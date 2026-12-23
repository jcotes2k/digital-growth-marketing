CREATE OR REPLACE VIEW public.content_performance_daily
WITH (security_invoker = true) AS
SELECT user_id,
       (measured_at AT TIME ZONE 'UTC')::date AS day,
       platform,
       count(*)::int AS posts,
       COALESCE(sum(views), 0)::bigint AS views,
       COALESCE(sum(reach), 0)::bigint AS reach,
       (COALESCE(sum(likes), 0) + COALESCE(sum(comments), 0) + COALESCE(sum(shares), 0))::bigint AS interactions
  FROM public.content_performance
 GROUP BY user_id, (measured_at AT TIME ZONE 'UTC')::date, platform;

GRANT SELECT ON public.content_performance_daily TO authenticated, service_role;