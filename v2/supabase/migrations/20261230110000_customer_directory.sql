-- Customer directory projection for isolated V2 only. No backfill of existing auth users.
create table if not exists public.customer_directory(
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
alter table public.customer_directory enable row level security;
create policy "customers read own directory row" on public.customer_directory for select to authenticated using(user_id=(select auth.uid()));
create policy "admins read customer directory" on public.customer_directory for select to authenticated using((select private.is_admin()));
grant select on public.customer_directory to authenticated;
create or replace function private.sync_customer_directory()
returns trigger language plpgsql security definer set search_path='' as $$
begin
  insert into public.customer_directory(user_id,email,created_at)
  values(new.id,coalesce(new.email,''),new.created_at)
  on conflict(user_id) do update set email=excluded.email;
  return new;
end;
$$;
revoke all on function private.sync_customer_directory() from public,anon,authenticated;
drop trigger if exists v2_sync_customer_directory on auth.users;
create trigger v2_sync_customer_directory after insert or update of email on auth.users
for each row execute function private.sync_customer_directory();
