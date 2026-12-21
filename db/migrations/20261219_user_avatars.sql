CREATE TABLE IF NOT EXISTS user_avatars (
  "userId" TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
  "mimeType" TEXT NOT NULL CHECK ("mimeType" IN ('image/webp', 'image/jpeg', 'image/png')),
  "data" BYTEA NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
