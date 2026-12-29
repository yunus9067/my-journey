CREATE TABLE IF NOT EXISTS tasks (
  user_id TEXT NOT NULL,
  id TEXT NOT NULL,
  date DATE NOT NULL,
  text TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  is_important BOOLEAN NOT NULL DEFAULT FALSE,
  category TEXT,
  color TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, id)
);
CREATE INDEX IF NOT EXISTS tasks_user_date_idx ON tasks (user_id, date, sort_order);

CREATE TABLE IF NOT EXISTS schedules (
  user_id TEXT NOT NULL,
  id TEXT NOT NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  title TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT 'sage',
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, id)
);
CREATE INDEX IF NOT EXISTS schedules_user_date_idx ON schedules (user_id, date, start_time);

CREATE TABLE IF NOT EXISTS notes (
  user_id TEXT NOT NULL,
  id TEXT NOT NULL,
  date DATE,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT 'yellow',
  category TEXT NOT NULL,
  pinned_to_desk BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, id)
);
CREATE INDEX IF NOT EXISTS notes_user_date_idx ON notes (user_id, date);
CREATE INDEX IF NOT EXISTS notes_user_pinned_idx ON notes (user_id, pinned_to_desk);

CREATE TABLE IF NOT EXISTS day_markers (
  user_id TEXT NOT NULL,
  date DATE NOT NULL,
  highlighter TEXT NOT NULL DEFAULT 'none',
  completed_sticker BOOLEAN,
  mood TEXT NOT NULL DEFAULT 'none',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, date)
);

CREATE TABLE IF NOT EXISTS focus_sessions (
  user_id TEXT NOT NULL,
  id TEXT NOT NULL,
  started_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ,
  duration_seconds INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, id)
);
CREATE INDEX IF NOT EXISTS focus_sessions_user_started_idx ON focus_sessions (user_id, started_at);

CREATE TABLE IF NOT EXISTS focus_timer_state (
  user_id TEXT NOT NULL PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'idle',
  duration_seconds INTEGER NOT NULL DEFAULT 1500,
  remaining_seconds INTEGER NOT NULL DEFAULT 1500,
  end_time BIGINT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_preferences (
  user_id TEXT NOT NULL PRIMARY KEY,
  season_pref TEXT NOT NULL DEFAULT 'auto',
  lang TEXT NOT NULL DEFAULT 'id',
  theme TEXT NOT NULL DEFAULT 'light',
  show_commemorations BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS local_imports (
  user_id TEXT NOT NULL PRIMARY KEY,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_avatars (
  "userId" TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  "mimeType" TEXT NOT NULL CHECK ("mimeType" IN ('image/webp', 'image/jpeg', 'image/png')),
  "data" BYTEA NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_desk_preferences (
  "userId" TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  "seasonMode" TEXT NOT NULL DEFAULT 'auto'
    CHECK ("seasonMode" IN ('auto', 'spring', 'summer', 'autumn', 'winter')),
  "bookColor" TEXT NOT NULL DEFAULT 'slate'
    CHECK ("bookColor" IN ('slate', 'sage', 'lavender', 'dusty-rose', 'terracotta', 'sand')),
  "bookStickers" JSONB NOT NULL DEFAULT '[]'::jsonb
    CHECK (jsonb_typeof("bookStickers") = 'array' AND jsonb_array_length("bookStickers") <= 4),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS push_subscriptions (
  endpoint TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  subscription JSONB NOT NULL,
  timezone TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'id' CHECK (language IN ('id', 'en')),
  last_sent_date TEXT,
  retry_after TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS push_subscriptions_user_idx ON push_subscriptions(user_id);
