-- Local development only (runs on `supabase db reset`, never in production).

-- Keep the event open while developing; production uses the migration's
-- 10/12-26/12 window, changed by the owner from the admin page.
update private.event_settings
set opens_at = '2026-01-01 00:00:00+07', closes_at = '2027-12-31 23:59:59+07';

-- A local owner for the admin page: owner@wish-tree.local / local-owner-password.
-- Production owners are created in the Supabase dashboard and listed in private.owners by hand.
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                        raw_app_meta_data, raw_user_meta_data, is_anonymous,
                        confirmation_token, recovery_token, email_change, email_change_token_new, email_change_token_current, phone_change, phone_change_token, reauthentication_token)
values ('00000000-0000-0000-0000-000000000000', '0000000a-0000-4000-8000-00000000000a', 'authenticated', 'authenticated', 'owner@wish-tree.local',
        extensions.crypt('local-owner-password', extensions.gen_salt('bf')), now(), now(), now(),
        '{"provider":"email","providers":["email"]}', '{}', false,
        '', '', '', '', '', '', '', '');
insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
values (gen_random_uuid(), '0000000a-0000-4000-8000-00000000000a', '0000000a-0000-4000-8000-00000000000a', 'email',
        '{"sub":"0000000a-0000-4000-8000-00000000000a","email":"owner@wish-tree.local","email_verified":true}', now(), now(), now());
insert into private.owners (user_id) values ('0000000a-0000-4000-8000-00000000000a');
