-- Run only after staging tests and backup. Existing rows and RLS are unchanged.
begin;
alter table public.recordings drop constraint if exists recordings_scenario_id_check;
alter table public.recordings add constraint recordings_scenario_id_check check (scenario_id ~ '^(kampus|keluarga|pasar|perjalanan)-(mudah|sedang|sulit)(-[2-5])?$');
commit;
