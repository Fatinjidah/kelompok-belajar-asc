-- Jalankan hanya setelah backup dan pengujian di lingkungan terpisah.
-- Prasyarat: schema.sql versi 1 sudah terpasang. Tidak menghapus akun atau XP.
begin;
create table if not exists public.asc_student_identity(
 user_id uuid primary key references public.profiles(id) on delete cascade,
 full_name text not null check(char_length(trim(full_name)) between 2 and 100),
 nim text not null check(nim ~ '^[0-9]{6,20}$'),
 requested_group smallint not null references public.groups(id),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 review_note text check(char_length(review_note)<=500),
 updated_at timestamptz not null default now()
);
create unique index if not exists asc_verified_nim_unique on public.asc_student_identity(nim) where status='approved';
alter table public.asc_student_identity enable row level security;
revoke all on public.asc_student_identity from public,anon,authenticated;
grant select on public.asc_student_identity to authenticated;
drop policy if exists asc_identity_own on public.asc_student_identity;
create policy asc_identity_own on public.asc_student_identity for select to authenticated using(user_id=auth.uid());

create or replace function public.asc_submit_identity(p_name text,p_nim text,p_group int) returns void
language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); existing_group smallint; n int;
begin
 if u is null or p_name is null or p_nim is null or p_group is null or char_length(trim(p_name)) not between 2 and 100 or trim(p_nim) !~ '^[0-9]{6,20}$' or p_group not between 1 and 7 then raise exception 'Identitas tidak valid'; end if;
 if not exists(select 1 from auth.users where id=u and email_confirmed_at is not null) then raise exception 'Email belum terverifikasi'; end if;
 select group_id into existing_group from public.group_members where user_id=u;
 if existing_group is not null and existing_group<>p_group then raise exception 'Kelompok lama harus dipertahankan';end if;
 if exists(select 1 from public.group_members where user_id=u and role='mentor') then raise exception 'Akun mentor dikelola pengelola';end if;
 insert into public.asc_student_identity(user_id,full_name,nim,requested_group) values(u,trim(p_name),trim(p_nim),p_group)
 on conflict(user_id) do update set full_name=excluded.full_name,nim=excluded.nim,requested_group=excluded.requested_group,status='pending',review_note=null,updated_at=now()
 where asc_student_identity.status<>'approved';
 get diagnostics n=row_count;
 if n=0 then raise exception 'Identitas terverifikasi hanya dapat diubah pengelola';end if;
end $$;
revoke all on function public.asc_submit_identity(text,text,int) from public,anon,authenticated;
grant execute on function public.asc_submit_identity(text,text,int) to authenticated;

-- Pengelola SQL Editor saja. Tidak diberikan kepada peserta maupun mentor.
create or replace function public.asc_review_identity(p_user uuid,p_approve boolean,p_note text default null) returns void
language plpgsql security definer set search_path='' as $$
declare req public.asc_student_identity%rowtype; existing_group smallint;
begin
 if p_user is null or p_approve is null then raise exception 'Parameter tidak valid';end if;
 select * into req from public.asc_student_identity where user_id=p_user for update;
 if not found or req.status<>'pending' then raise exception 'Pengajuan tidak ditemukan atau tidak menunggu';end if;
 if p_approve then
  select group_id into existing_group from public.group_members where user_id=p_user;
  if existing_group is not null and existing_group<>req.requested_group then raise exception 'Kelompok tidak cocok';end if;
  insert into public.group_members(user_id,group_id,role) values(p_user,req.requested_group,'participant') on conflict(user_id) do nothing;
  if not exists(select 1 from public.group_members where user_id=p_user and group_id=req.requested_group) then raise exception 'Kelompok tidak cocok';end if;
 end if;
 update public.asc_student_identity set status=case when p_approve then 'approved' else 'rejected' end,review_note=left(p_note,500),updated_at=now() where user_id=p_user;
end $$;
revoke all on function public.asc_review_identity(uuid,boolean,text) from public,anon,authenticated;
grant execute on function public.asc_review_identity(uuid,boolean,text) to service_role;

-- Menutup jalur bergabung lama. Anggota yang sudah ada tetap utuh.
create or replace function public.asc_join_group(p_group int) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or p_group is null or p_group not between 1 and 7 then raise exception 'Kelompok tidak valid';end if;
 if public.asc_my_group()=p_group then return;end if;
 raise exception 'Ajukan identitas dan tunggu persetujuan pengelola';
end $$;
revoke all on function public.asc_join_group(int) from public,anon,authenticated;
grant execute on function public.asc_join_group(int) to authenticated;
commit;
