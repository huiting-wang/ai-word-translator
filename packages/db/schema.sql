create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email varchar(255) not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists words (
  id uuid primary key default gen_random_uuid(),
  english varchar(255) not null unique,
  chinese varchar(255) not null,
  phonetic varchar(255),
  part_of_speech varchar(100),
  definition text,
  example text,
  created_at timestamptz not null default now()
);

create table if not exists translation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  word_id uuid not null references words(id) on delete cascade,
  translated_at timestamptz not null default now()
);

create index if not exists translation_history_user_id_translated_at_idx
  on translation_history (user_id, translated_at desc);

create table if not exists favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  word_id uuid not null references words(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint favorites_user_id_word_id_key unique (user_id, word_id)
);
