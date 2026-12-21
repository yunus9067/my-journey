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
