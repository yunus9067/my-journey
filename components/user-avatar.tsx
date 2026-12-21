"use client";

import { useEffect, useState } from "react";
import { BookOpen, Cat, Cloud, Coffee, Flame, Flower2, LampDesk, Moon, Snowflake, Star } from "lucide-react";
import type { AvatarPreset } from "@/lib/profile-avatar";

const presetIcons = {
  cloud: Cloud,
  "flame-lavender": Flame,
  coffee: Coffee,
  lamp: LampDesk,
  book: BookOpen,
  star: Star,
  moon: Moon,
  "snowflake-winter": Snowflake,
  flower: Flower2,
  cat: Cat,
} satisfies Record<AvatarPreset, typeof Cloud>;

const sizes = { sm: "h-8 w-8", md: "h-12 w-12", lg: "h-24 w-24" } as const;
const iconSizes = { sm: 16, md: 22, lg: 42 } as const;

export function UserAvatar({ name, image, size = "md", className = "" }: {
  name: string;
  image?: string | null;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [image]);
  const preset = image?.startsWith("preset:") ? image.slice(7) as AvatarPreset : null;
  const PresetIcon = preset && preset in presetIcons ? presetIcons[preset] : null;
  const usableImage = image && (image.startsWith("/api/profile/avatar/") || image.startsWith("https://"));
  const initial = name.trim().charAt(0).toLocaleUpperCase() || "?";
  const base = `relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-lavender text-ink ${sizes[size]} ${className}`;
  if (usableImage && !failed) return <span className={base}><img src={image} alt={`${name} avatar`} referrerPolicy="no-referrer" className="h-full w-full object-cover" onError={() => setFailed(true)} /></span>;
  if (PresetIcon) return <span className={`${base} bg-[var(--season-accent-soft)] text-[var(--season-accent)]`} aria-label={`${name} avatar`}><PresetIcon size={iconSizes[size]} strokeWidth={1.8} /></span>;
  return <span className={`${base} font-extrabold`} aria-label={`${name} avatar`}>{initial}</span>;
}
