create table if not exists public.users (
    id integer generated always as identity primary key,
    name varchar(255) not null,
    email varchar(255) not null unique,
    created_at timestamptz not null default now()
);

create table if not exists public.resume_analyses (
    id bigint generated always as identity primary key,
    user_id integer not null references public.users(id) on delete cascade,
    file_name text not null,
    score integer not null,
    strengths jsonb not null default '[]'::jsonb,
    improvements jsonb not null default '[]'::jsonb,
    suggestions jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists public.career_roadmaps (
    id bigint generated always as identity primary key,
    user_id integer not null references public.users(id) on delete cascade,
    target_role text not null,
    phases jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
    id bigint generated always as identity primary key,
    user_id integer not null references public.users(id) on delete cascade,
    role text not null check (role in ('user', 'assistant')),
    content text not null,
    created_at timestamptz not null default now()
);

create table if not exists public.cold_email_drafts (
    id bigint generated always as identity primary key,
    user_id integer not null references public.users(id) on delete cascade,
    recipient_name text not null default '',
    company text not null default '',
    role text not null default '',
    goal text not null default '',
    generated_email text not null,
    created_at timestamptz not null default now()
);

create table if not exists public.interview_questions (
    id bigint generated always as identity primary key,
    user_id integer not null references public.users(id) on delete cascade,
    target_role text not null,
    questions jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create index if not exists resume_analyses_user_id_idx on public.resume_analyses(user_id);
create index if not exists career_roadmaps_user_id_idx on public.career_roadmaps(user_id);
create index if not exists chat_messages_user_id_idx on public.chat_messages(user_id);
create index if not exists cold_email_drafts_user_id_idx on public.cold_email_drafts(user_id);
create index if not exists interview_questions_user_id_idx on public.interview_questions(user_id);
