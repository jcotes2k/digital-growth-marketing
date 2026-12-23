CREATE OR REPLACE FUNCTION public.keep_calendar_owner()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.user_id := OLD.user_id;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS keep_calendar_owner ON public.editorial_calendar;
CREATE TRIGGER keep_calendar_owner
BEFORE UPDATE ON public.editorial_calendar
FOR EACH ROW EXECUTE FUNCTION public.keep_calendar_owner();