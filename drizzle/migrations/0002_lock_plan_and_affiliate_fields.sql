-- Subscriptions: users may only create their initial free row, never edit it
DROP POLICY IF EXISTS "Users can update their own subscription" ON public.user_subscriptions;
DROP POLICY IF EXISTS "Users can insert their own subscription" ON public.user_subscriptions;
CREATE POLICY "Users can create their own free subscription"
  ON public.user_subscriptions FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND plan = 'free'
    AND COALESCE(is_trial, false) = false
    AND trial_code IS NULL
    AND expires_at IS NULL
  );

-- Trial codes are validated server-side only
DROP POLICY IF EXISTS "Anyone can read active trial codes" ON public.trial_codes;

CREATE OR REPLACE FUNCTION public.activate_trial(_code text DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _sub public.user_subscriptions%ROWTYPE;
  _tc public.trial_codes%ROWTYPE;
  _plan public.subscription_plan := 'gold';
  _days integer := 7;
  _label text := 'TRIAL_STANDARD';
  _expires timestamptz;
  _clean text := upper(btrim(COALESCE(_code, '')));
BEGIN
  IF _uid IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'No autenticado');
  END IF;

  SELECT * INTO _sub FROM public.user_subscriptions WHERE user_id = _uid FOR UPDATE;
  IF NOT FOUND THEN
    INSERT INTO public.user_subscriptions (user_id, plan) VALUES (_uid, 'free') RETURNING * INTO _sub;
  END IF;

  IF _sub.trial_code IS NOT NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Ya has usado tu prueba gratuita');
  END IF;
  IF _sub.plan <> 'free' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Ya tienes un plan activo');
  END IF;

  IF _clean <> '' THEN
    SELECT * INTO _tc FROM public.trial_codes WHERE code = _clean AND is_active = true FOR UPDATE;
    IF NOT FOUND THEN
      RETURN jsonb_build_object('success', false, 'error', 'Código inválido o expirado');
    END IF;
    IF _tc.expires_at IS NOT NULL AND _tc.expires_at < now() THEN
      RETURN jsonb_build_object('success', false, 'error', 'Este código ha expirado');
    END IF;
    IF _tc.max_uses IS NOT NULL AND _tc.current_uses >= _tc.max_uses THEN
      RETURN jsonb_build_object('success', false, 'error', 'Este código ya alcanzó el límite de usos');
    END IF;
    _plan := _tc.plan;
    _days := _tc.duration_days;
    _label := _tc.code;
    UPDATE public.trial_codes SET current_uses = current_uses + 1 WHERE id = _tc.id;
  END IF;

  _expires := now() + make_interval(days => _days);

  UPDATE public.user_subscriptions
     SET plan = _plan, is_trial = true, trial_code = _label, expires_at = _expires, started_at = now()
   WHERE id = _sub.id;

  RETURN jsonb_build_object('success', true, 'plan', _plan, 'expires_at', _expires, 'duration_days', _days);
END;
$$;

CREATE OR REPLACE FUNCTION public.expire_my_trial()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.user_subscriptions
     SET plan = 'free', is_trial = false, expires_at = NULL
   WHERE user_id = auth.uid() AND is_trial = true AND expires_at IS NOT NULL AND expires_at < now();
$$;

REVOKE ALL ON FUNCTION public.activate_trial(text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.expire_my_trial() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.activate_trial(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.expire_my_trial() TO authenticated;

-- Affiliates: money fields are server-owned
CREATE OR REPLACE FUNCTION public.protect_affiliate_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF COALESCE(auth.jwt() ->> 'role', '') NOT IN ('authenticated', 'anon') OR public.is_admin(auth.uid()) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.commission_rate := 0.10;
    NEW.total_earned := 0;
    NEW.pending_payout := 0;
    NEW.is_active := true;
  ELSE
    NEW.user_id := OLD.user_id;
    NEW.affiliate_code := OLD.affiliate_code;
    NEW.commission_rate := OLD.commission_rate;
    NEW.total_earned := OLD.total_earned;
    NEW.pending_payout := OLD.pending_payout;
    NEW.is_active := OLD.is_active;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.protect_affiliate_fields() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS protect_affiliate_fields ON public.affiliates;
CREATE TRIGGER protect_affiliate_fields
  BEFORE INSERT OR UPDATE ON public.affiliates
  FOR EACH ROW EXECUTE FUNCTION public.protect_affiliate_fields();

DROP POLICY IF EXISTS "Admins can update all affiliates" ON public.affiliates;
CREATE POLICY "Admins can update all affiliates"
  ON public.affiliates FOR UPDATE TO authenticated
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

-- Payout requests always start pending and within the available balance
CREATE OR REPLACE FUNCTION public.protect_payout_request()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _available numeric;
BEGIN
  IF COALESCE(auth.jwt() ->> 'role', '') NOT IN ('authenticated', 'anon') OR public.is_admin(auth.uid()) THEN
    RETURN NEW;
  END IF;
  SELECT pending_payout INTO _available FROM public.affiliates WHERE id = NEW.affiliate_id;
  IF NEW.amount IS NULL OR NEW.amount < 10 OR NEW.amount > COALESCE(_available, 0) THEN
    RAISE EXCEPTION 'Monto de retiro inválido';
  END IF;
  NEW.status := 'pending';
  NEW.processed_at := NULL;
  NEW.admin_notes := NULL;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.protect_payout_request() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS protect_payout_request ON public.affiliate_payouts;
CREATE TRIGGER protect_payout_request
  BEFORE INSERT ON public.affiliate_payouts
  FOR EACH ROW EXECUTE FUNCTION public.protect_payout_request();