-- Consultations table to store Digital Rx sections
create table if not exists public.consultations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  doctor_id text not null,
  patient_id uuid not null,
  appointment_id uuid null,
  chief_complaint text null,
  examination jsonb null,
  diagnosis jsonb null,
  medication jsonb null,
  procedure jsonb null,
  investigation jsonb null,
  advice text null,
  attachments jsonb null,
  follow_up text null,
  share_with_patient boolean not null default false,
  status text not null default 'active'
);

-- Relationships
alter table public.consultations
  add constraint consultations_patient_id_fkey
  foreign key (patient_id) references public.patients(id) on delete cascade;

-- Basic RLS policy mirroring other tables (requires RLS enabled projects)
alter table public.consultations enable row level security;

do $$ begin
  create policy "Consultations are viewable by doctor" on public.consultations
    for select using (auth.uid()::text = doctor_id);
exception when others then null; end $$;

do $$ begin
  create policy "Consultations are insertable by doctor" on public.consultations
    for insert with check (auth.uid()::text = doctor_id);
exception when others then null; end $$;

do $$ begin
  create policy "Consultations are updatable by doctor" on public.consultations
    for update using (auth.uid()::text = doctor_id);
exception when others then null; end $$;

-- Trigger to keep updated_at fresh
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_consultations_updated_at on public.consultations;
create trigger set_consultations_updated_at
before update on public.consultations
for each row execute function public.set_updated_at();

