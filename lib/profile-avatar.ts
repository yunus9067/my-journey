export const AVATAR_PRESETS = [
  "cloud", "flame-lavender", "coffee", "lamp", "book", "star", "moon", "snowflake-winter", "flower", "cat",
] as const;

export type AvatarPreset = (typeof AVATAR_PRESETS)[number];
export function isAvatarPreset(value: string): value is AvatarPreset {
  return (AVATAR_PRESETS as readonly string[]).includes(value);
}
