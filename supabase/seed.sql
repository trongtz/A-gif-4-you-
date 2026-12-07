-- Local development only (runs on `supabase db reset`, never in production).

-- Keep the event open while developing; production uses the migration's
-- 10/12-26/12 window, changed by the owner from the admin page.
update private.event_settings
set opens_at = '2026-01-01 00:00:00+07', closes_at = '2027-12-31 23:59:59+07';
