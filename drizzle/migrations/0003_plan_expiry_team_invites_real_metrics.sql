-- ============ 1. PLAN EXPIRY ============
CREATE OR REPLACE FUNCTION public.sync_my_plan()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _sub public.user_subscriptions%ROWTYPE;
  _grace interval;
  _label text;
  _auto_renews boolean;
BEGIN
  IF _uid IS NULL THEN
    RETURN jsonb_build_object('status', 'anonymous');
  END IF;

  SELECT * INTO _sub FROM public.user_subscriptions WHERE user_id = _uid FOR UPDATE;
  IF NOT FOUND OR _sub.plan = 'free' OR _sub.expires_at IS NULL THEN
    RETURN jsonb_build_object('status', 'ok');
  END IF;

  _grace := CASE WHEN COALESCE(_sub.is_trial, false) THEN interval '0' ELSE interval '3 days' END;
  _label := initcap(_sub.plan::text);

  IF _sub.expires_at + _grace < now() THEN
    UPDATE public.user_subscriptions
       SET plan = 'free', is_trial = false, expires_at = NULL
     WHERE id = _sub.id;
    INSERT INTO public.notifications (user_id, title, body, type)
    VALUES (
      _uid,
      CASE WHEN COALESCE(_sub.is_trial, false) THEN 'Tu prueba gratuita terminó' ELSE 'Tu plan ' || _label || ' venció' END,
      'Tu cuenta volvió al plan Gratis. Tu trabajo sigue guardado; elige un plan para recuperar las herramientas de pago.',
      'plan_expired'
    );
    RETURN jsonb_build_object('status', 'downgraded', 'previous_plan', _sub.plan);
  END IF;

  IF _sub.expires_at < now() + interval '3 days' THEN
    SELECT EXISTS (
      SELECT 1 FROM public.epayco_subscriptions WHERE user_id = _uid AND status = 'active'
    ) INTO _auto_renews;

    IF NOT _auto_renews AND NOT EXISTS (
      SELECT 1 FROM public.notifications
       WHERE user_id = _uid AND type = 'plan_reminder' AND created_at > now() - interval '7 days'
    ) THEN
      INSERT INTO public.notifications (user_id, title, body, type)
      VALUES (
        _uid,
        CASE WHEN COALESCE(_sub.is_trial, false) THEN 'Tu prueba gratuita está por terminar' ELSE 'Tu plan ' || _label || ' está por vencer' END,
        'Vence el ' || to_char(_sub.expires_at AT TIME ZONE 'America/Bogota', 'DD/MM/YYYY') || '. Elige un plan para no perder el acceso a tus herramientas.',
        'plan_reminder'
      );
    END IF;
    RETURN jsonb_build_object('status', 'expiring', 'expires_at', _sub.expires_at);
  END IF;

  RETURN jsonb_build_object('status', 'ok');
END;
$$;

REVOKE EXECUTE ON FUNCTION public.sync_my_plan() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.sync_my_plan() TO authenticated, service_role;

-- ============ 2. TEAM INVITES AND ROLES ============
ALTER TABLE public.team_members ADD COLUMN IF NOT EXISTS invite_token uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX IF NOT EXISTS team_members_invite_token_key ON public.team_members (invite_token);
CREATE INDEX IF NOT EXISTS team_members_member_id_idx ON public.team_members (member_id, workspace_owner);

CREATE OR REPLACE FUNCTION public.protect_team_member_fields()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR current_setting('app.team_accept', true) = '1' THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.member_id := NULL;
    NEW.status := 'pending';
    NEW.accepted_at := NULL;
    NEW.member_email := lower(btrim(NEW.member_email));
    NEW.invite_token := gen_random_uuid();
  ELSE
    NEW.member_id := OLD.member_id;
    NEW.accepted_at := OLD.accepted_at;
    NEW.workspace_owner := OLD.workspace_owner;
    NEW.member_email := OLD.member_email;
    NEW.invite_token := OLD.invite_token;
    IF NEW.status = 'active' AND OLD.member_id IS NULL THEN
      NEW.status := OLD.status;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS protect_team_member_fields ON public.team_members;
CREATE TRIGGER protect_team_member_fields
BEFORE INSERT OR UPDATE ON public.team_members
FOR EACH ROW EXECUTE FUNCTION public.protect_team_member_fields();

CREATE OR REPLACE FUNCTION public.notify_team_invite()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _invitee uuid;
  _owner_name text;
BEGIN
  SELECT user_id INTO _invitee FROM public.profiles WHERE lower(email) = lower(NEW.member_email) LIMIT 1;
  IF _invitee IS NOT NULL AND _invitee <> NEW.workspace_owner THEN
    SELECT full_name INTO _owner_name FROM public.profiles WHERE user_id = NEW.workspace_owner;
    INSERT INTO public.notifications (user_id, title, body, type, link)
    VALUES (
      _invitee,
      'Te invitaron a un equipo',
      COALESCE(_owner_name, 'Un usuario') || ' te invitó a colaborar. Acepta la invitación para ver su calendario.',
      'team_invite',
      '/invitacion/' || NEW.invite_token
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS notify_team_invite ON public.team_members;
CREATE TRIGGER notify_team_invite
AFTER INSERT ON public.team_members
FOR EACH ROW EXECUTE FUNCTION public.notify_team_invite();

REVOKE EXECUTE ON FUNCTION public.protect_team_member_fields() FROM public, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.notify_team_invite() FROM public, anon, authenticated;

-- Workspaces (owner ids) the signed-in user belongs to with at least the given role.
CREATE OR REPLACE FUNCTION public.my_workspaces(_min_role text DEFAULT 'viewer')
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT workspace_owner
    FROM public.team_members
   WHERE member_id = auth.uid()
     AND status = 'active'
     AND CASE _min_role
           WHEN 'admin' THEN role = 'admin'
           WHEN 'editor' THEN role IN ('admin', 'editor')
           ELSE true
         END;
$$;

REVOKE EXECUTE ON FUNCTION public.my_workspaces(text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.my_workspaces(text) TO authenticated, service_role;

-- Invitations and memberships of the signed-in user, with the owner's name.
CREATE OR REPLACE FUNCTION public.my_team_memberships()
RETURNS TABLE (id uuid, invite_token uuid, workspace_owner uuid, owner_name text, role text, status text, invited_at timestamptz)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT tm.id, tm.invite_token, tm.workspace_owner, COALESCE(p.full_name, 'Equipo'), tm.role, tm.status, tm.invited_at
    FROM public.team_members tm
    LEFT JOIN public.profiles p ON p.user_id = tm.workspace_owner
   WHERE tm.workspace_owner <> auth.uid()
     AND (
       (tm.member_id = auth.uid() AND tm.status = 'active')
       OR (tm.status = 'pending' AND lower(tm.member_email) = lower(auth.jwt() ->> 'email'))
     )
   ORDER BY tm.invited_at DESC;
$$;

REVOKE EXECUTE ON FUNCTION public.my_team_memberships() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.my_team_memberships() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.team_invite_info(_token uuid)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT jsonb_build_object(
        'found', true,
        'owner_name', COALESCE(p.full_name, 'Equipo'),
        'role', tm.role,
        'status', tm.status,
        'member_email', tm.member_email,
        'for_me', lower(tm.member_email) = lower(auth.jwt() ->> 'email'),
        'is_owner', tm.workspace_owner = auth.uid())
       FROM public.team_members tm
       LEFT JOIN public.profiles p ON p.user_id = tm.workspace_owner
      WHERE tm.invite_token = _token),
    jsonb_build_object('found', false));
$$;

REVOKE EXECUTE ON FUNCTION public.team_invite_info(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.team_invite_info(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.accept_team_invite(_token uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _email text := lower(COALESCE(auth.jwt() ->> 'email', ''));
  _tm public.team_members%ROWTYPE;
  _name text;
BEGIN
  IF _uid IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Debes iniciar sesión para aceptar la invitación');
  END IF;

  SELECT * INTO _tm FROM public.team_members WHERE invite_token = _token FOR UPDATE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('success', false, 'error', 'La invitación no existe o fue eliminada');
  END IF;
  IF _tm.workspace_owner = _uid THEN
    RETURN jsonb_build_object('success', false, 'error', 'No puedes aceptar tu propia invitación');
  END IF;
  IF _tm.status <> 'pending' THEN
    RETURN jsonb_build_object('success', false, 'error', 'Esta invitación ya fue usada');
  END IF;
  IF lower(_tm.member_email) <> _email THEN
    RETURN jsonb_build_object('success', false, 'error', 'Esta invitación es para otro correo. Inicia sesión con ' || _tm.member_email);
  END IF;

  PERFORM set_config('app.team_accept', '1', true);
  UPDATE public.team_members
     SET member_id = _uid, status = 'active', accepted_at = now()
   WHERE id = _tm.id;
  PERFORM set_config('app.team_accept', '0', true);

  SELECT full_name INTO _name FROM public.profiles WHERE user_id = _uid;
  INSERT INTO public.notifications (user_id, title, body, type)
  VALUES (_tm.workspace_owner, 'Invitación aceptada', COALESCE(_name, _tm.member_email) || ' ya forma parte de tu equipo.', 'team');

  RETURN jsonb_build_object('success', true, 'role', _tm.role);
END;
$$;

REVOKE EXECUTE ON FUNCTION public.accept_team_invite(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.accept_team_invite(uuid) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.leave_team(_membership_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _n integer;
BEGIN
  DELETE FROM public.team_members WHERE id = _membership_id AND member_id = auth.uid();
  GET DIAGNOSTICS _n = ROW_COUNT;
  RETURN _n > 0;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.leave_team(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.leave_team(uuid) TO authenticated, service_role;

-- Calendar shared with the team, by role.
DROP POLICY IF EXISTS "Users can view their own content" ON public.editorial_calendar;
DROP POLICY IF EXISTS "Users can create their own content" ON public.editorial_calendar;
DROP POLICY IF EXISTS "Users can update their own content" ON public.editorial_calendar;
DROP POLICY IF EXISTS "Users can delete their own content" ON public.editorial_calendar;

CREATE POLICY "Owner and team can view content" ON public.editorial_calendar
FOR SELECT TO authenticated
USING (user_id = (select auth.uid()) OR user_id IN (select public.my_workspaces('viewer')));

CREATE POLICY "Owner and editors can create content" ON public.editorial_calendar
FOR INSERT TO authenticated
WITH CHECK (user_id = (select auth.uid()) OR user_id IN (select public.my_workspaces('editor')));

CREATE POLICY "Owner and editors can update content" ON public.editorial_calendar
FOR UPDATE TO authenticated
USING (user_id = (select auth.uid()) OR user_id IN (select public.my_workspaces('editor')))
WITH CHECK (user_id = (select auth.uid()) OR user_id IN (select public.my_workspaces('editor')));

CREATE POLICY "Owner and team admins can delete content" ON public.editorial_calendar
FOR DELETE TO authenticated
USING (user_id = (select auth.uid()) OR user_id IN (select public.my_workspaces('admin')));

-- ============ 3. REAL METRICS ============
ALTER TABLE public.content_performance
  ADD COLUMN IF NOT EXISTS title text,
  ADD COLUMN IF NOT EXISTS investment numeric NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS revenue numeric NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS source text NOT NULL DEFAULT 'manual';

CREATE OR REPLACE VIEW public.content_performance_summary
WITH (security_invoker = true) AS
SELECT user_id,
       platform,
       count(*)::int AS posts,
       COALESCE(sum(views), 0)::bigint AS views,
       COALESCE(sum(reach), 0)::bigint AS reach,
       COALESCE(sum(likes), 0)::bigint AS likes,
       COALESCE(sum(comments), 0)::bigint AS comments,
       COALESCE(sum(shares), 0)::bigint AS shares,
       COALESCE(sum(clicks), 0)::bigint AS clicks,
       COALESCE(sum(investment), 0)::numeric AS investment,
       COALESCE(sum(revenue), 0)::numeric AS revenue,
       min(measured_at) AS first_measured_at,
       max(measured_at) AS last_measured_at
  FROM public.content_performance
 GROUP BY user_id, platform;

GRANT SELECT ON public.content_performance_summary TO authenticated, service_role;