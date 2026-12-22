create schema if not exists community_private;
revoke all on schema community_private from public;
grant usage on schema community_private to authenticated;

create table public.community_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 3 and 80),
  description text not null check (char_length(btrim(description)) between 10 and 500),
  created_at timestamptz not null default now()
);

create table public.community_memberships (
  community_id uuid references public.communities(id) on delete cascade,
  user_id uuid default auth.uid() references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
  note text not null default '' check (char_length(note) <= 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  created_at timestamptz not null default now(),
  primary key (community_id, user_id)
);

create table public.community_entries (
  id uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.communities(id) on delete cascade,
  author_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '',
  parent_id uuid,
  title text,
  body text not null check (char_length(btrim(body)) between 1 and 8000),
  created_at timestamptz not null default now(),
  unique (community_id, id),
  foreign key (community_id, parent_id) references public.community_entries(community_id, id) on delete cascade,
  check ((parent_id is null and title is not null and char_length(btrim(title)) between 3 and 140)
      or (parent_id is not null and title is null))
);

create index community_entries_feed on public.community_entries (community_id, parent_id, created_at desc, id desc);

alter table public.community_admins enable row level security;
alter table public.communities enable row level security;
alter table public.community_memberships enable row level security;
alter table public.community_entries enable row level security;

revoke all on public.community_admins, public.communities, public.community_memberships, public.community_entries from public, anon, authenticated;
grant select on public.community_admins to authenticated;
grant select on public.communities to anon, authenticated;
grant insert (name, description), update (name, description) on public.communities to authenticated;
grant select on public.community_memberships to authenticated;
grant insert (community_id, display_name, note), update (status) on public.community_memberships to authenticated;
grant select, delete on public.community_entries to authenticated;
grant insert (community_id, parent_id, title, body), update (title, body) on public.community_entries to authenticated;

create function community_private.can_read(target uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.communities where id = target and owner_id = (select auth.uid()))
      or exists (select 1 from public.community_memberships
                 where community_id = target and user_id = (select auth.uid()) and status = 'approved')
$$;
revoke all on function community_private.can_read(uuid) from public;
grant execute on function community_private.can_read(uuid) to authenticated;

create function community_private.name_entry() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  -- Save a display name with the entry without exposing applications to other members.
  if exists (select 1 from public.communities where id = new.community_id and owner_id = new.author_id) then
    new.author_name := 'Community admin';
  else
    select display_name into new.author_name from public.community_memberships
    where community_id = new.community_id and user_id = new.author_id and status = 'approved';
  end if;
  -- Replies attach to the discussion, keeping the thread a single level deep.
  if new.parent_id is not null and not exists (
    select 1 from public.community_entries
    where id = new.parent_id and community_id = new.community_id and parent_id is null
  ) then
    raise exception 'Choose a valid discussion for this reply.';
  end if;
  return new;
end;
$$;
revoke all on function community_private.name_entry() from public;
create trigger name_community_entry before insert on public.community_entries
for each row execute function community_private.name_entry();

create policy "Admins see own role" on public.community_admins for select to authenticated
using (user_id = (select auth.uid()));

create policy "Community directory is public" on public.communities for select to anon, authenticated using (true);
create policy "Site admins create communities" on public.communities for insert to authenticated
with check (owner_id = (select auth.uid()) and exists (select 1 from public.community_admins where user_id = (select auth.uid())));
create policy "Owners edit community" on public.communities for update to authenticated
using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

create policy "Applicant and owner see request" on public.community_memberships for select to authenticated
using (user_id = (select auth.uid()) or exists (
  select 1 from public.communities where id = community_id and owner_id = (select auth.uid())
));
create policy "Users request their own membership" on public.community_memberships for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'pending');
create policy "Owners decide membership" on public.community_memberships for update to authenticated
using (exists (select 1 from public.communities where id = community_id and owner_id = (select auth.uid())))
with check (status in ('approved', 'declined') and exists (
  select 1 from public.communities where id = community_id and owner_id = (select auth.uid())
));

create policy "Members read discussions" on public.community_entries for select to authenticated
using (community_private.can_read(community_id));
create policy "Members write discussions" on public.community_entries for insert to authenticated
with check (author_id = (select auth.uid()) and community_private.can_read(community_id));
create policy "Authors edit their entries" on public.community_entries for update to authenticated
using (author_id = (select auth.uid()) and community_private.can_read(community_id))
with check (author_id = (select auth.uid()) and community_private.can_read(community_id));
create policy "Authors and owners remove entries" on public.community_entries for delete to authenticated
using (community_private.can_read(community_id) and (author_id = (select auth.uid()) or exists (
  select 1 from public.communities where id = community_id and owner_id = (select auth.uid())
)));
