-- Run in Supabase > SQL Editor AFTER creating Charles's login under Authentication > Users > Add user
-- (use parkscharles838@gmail.com and tick "Auto Confirm User").
-- This gives that login access to admin.html.
insert into charlies.admins (user_id)
select id from auth.users where email = lower('parkscharles838@gmail.com')
on conflict do nothing;
select u.email from charlies.admins a join auth.users u on u.id = a.user_id;
