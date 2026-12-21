"use client";

import { useState, type CSSProperties } from "react";
import { Brush, Cloud, Flame, Star, Coffee, Flower2, Snowflake, Moon, BookOpen, Leaf, Ribbon, Check, RotateCcw } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import type { TranslationKey } from "@/lib/i18n";
import { useDeskCustomization } from "@/hooks/use-desk-customization";
import { useSeason } from "@/hooks/use-season";
import { BOOK_COLORS, BOOK_STICKERS, BOOK_STICKER_SLOTS, type BookColor, type BookStickerId, type BookStickerSlot, type DeskSeasonMode } from "@/lib/desk-preferences";
import { DeskDialog } from "./dashboard/desk-dialog";

const colors: Record<BookColor, { label: TranslationKey; color: string; ribbon: string }> = {
  slate: { label: "Slate Blue", color: "#607d8b", ribbon: "#405766" }, sage: { label: "Sage", color: "#718a70", ribbon: "#496148" },
  lavender: { label: "Lavender", color: "#9284a9", ribbon: "#685b7c" }, "dusty-rose": { label: "Dusty Rose", color: "#b47d83", ribbon: "#87585e" },
  terracotta: { label: "Terracotta", color: "#aa7057", ribbon: "#784a37" }, sand: { label: "Sand", color: "#c6ad77", ribbon: "#927a49" },
};
const stickerIcons = { cloud: Cloud, flame: Flame, star: Star, coffee: Coffee, flower: Flower2, snow: Snowflake, moon: Moon, book: BookOpen, leaf: Leaf, ribbon: Ribbon };
const stickerNames: Record<BookStickerId, TranslationKey> = { cloud: "Awan", flame: "Api Lavender", star: "Bintang", coffee: "Kopi", flower: "Bunga", snow: "Salju", moon: "Bulan", book: "Buku", leaf: "Daun", ribbon: "Pita" };
const seasons: DeskSeasonMode[] = ["auto", "spring", "summer", "autumn", "winter"];
const seasonNames: Record<DeskSeasonMode, TranslationKey> = { auto: "Otomatis (Ikut Bulan)", spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter" };
const slotNames: Record<BookStickerSlot, TranslationKey> = { "top-left": "Kiri atas", "top-right": "Kanan atas", "bottom-left": "Kiri bawah", "bottom-right": "Kanan bawah" };
const seasonSwatches = { winter: "#9bb4c5", spring: "#d7a6b5", summer: "#d6bb69", fall: "#bb7959" };

export function DeskCustomizationButton({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const { season } = useSeason();
  const { preferences, save } = useDeskCustomization();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(preferences);
  const [saving, setSaving] = useState(false);
  function show() { setDraft(preferences); setOpen(true); }
  async function persist(next: typeof draft) { setSaving(true); try { await save(next); setOpen(false); } catch { /* Keep the dialog open for retry. */ } finally { setSaving(false); } }
  function toggleSticker(id: BookStickerId) {
    const exists = draft.bookStickers.some(sticker => sticker.id === id);
    if (exists) setDraft({ ...draft, bookStickers: draft.bookStickers.filter(sticker => sticker.id !== id) });
    else if (draft.bookStickers.length < 4) {
      const used = new Set(draft.bookStickers.map(sticker => sticker.slot));
      const slot = BOOK_STICKER_SLOTS.find(item => !used.has(item)) ?? "top-left";
      setDraft({ ...draft, bookStickers: [...draft.bookStickers, { id, slot }] });
    }
  }
  const selectedColor = colors[draft.bookColor];
  const previewSeason = draft.seasonMode === "auto" ? season : draft.seasonMode === "autumn" ? "fall" : draft.seasonMode;
  return <>
    <button type="button" className="desk-customize-trigger" onClick={show} aria-label={t("Kustomisasi Meja")} title={t("Kustomisasi Meja")}><Brush size={compact ? 15 : 14} />{!compact && <span>{t("Atur")}</span>}</button>
    {open && <DeskDialog title={t("Kustomisasi Meja")} onClose={() => setOpen(false)} className="desk-customize-dialog">
      <div className="customize-body">
        <section><h3>{t("Tema Musim")}</h3><div className="customize-options season-options">{seasons.map(item => <button type="button" key={item} aria-pressed={draft.seasonMode === item} onClick={() => setDraft({ ...draft, seasonMode: item })}>{t(seasonNames[item])}{draft.seasonMode === item && <Check size={14} />}</button>)}</div><div className={`customize-season-preview preview-${previewSeason}`}><span className="customize-season-swatch" style={{ background: seasonSwatches[previewSeason] }} /><span>{t(seasonNames[draft.seasonMode])}</span><small>{draft.seasonMode === "auto" ? t("Ikut bulan perangkat") : t("Pratinjau tema musim")}</small></div></section>
        <section><h3>{t("Warna Sampul")}</h3><div className="book-color-options">{BOOK_COLORS.map(color => <button type="button" key={color} aria-label={t(colors[color].label)} title={t(colors[color].label)} aria-pressed={draft.bookColor === color} onClick={() => setDraft({ ...draft, bookColor: color })} style={{ background: colors[color].color }}>{draft.bookColor === color && <Check size={16} />}</button>)}</div></section>
        <section><h3>{t("Stiker Sampul")} <small>{draft.bookStickers.length}/4</small></h3><div className="customize-options sticker-options">{BOOK_STICKERS.map(id => { const Icon = stickerIcons[id]; const active = draft.bookStickers.some(item => item.id === id); return <button type="button" key={id} aria-pressed={active} onClick={() => toggleSticker(id)} disabled={!active && draft.bookStickers.length >= 4}><Icon size={15} />{t(stickerNames[id])}{active && <Check size={13} />}</button>; })}</div>
          {draft.bookStickers.length > 0 && <div className="sticker-slot-list">{draft.bookStickers.map(sticker => <label key={sticker.id}><span>{t(stickerNames[sticker.id])}</span><select value={sticker.slot} onChange={event => setDraft({ ...draft, bookStickers: draft.bookStickers.map(item => item.id === sticker.id ? { ...item, slot: event.target.value as BookStickerSlot } : item) })}>{BOOK_STICKER_SLOTS.map(slot => <option key={slot} value={slot} disabled={slot !== sticker.slot && draft.bookStickers.some(item => item.id !== sticker.id && item.slot === slot)}>{t(slotNames[slot])}</option>)}</select></label>)}</div>}
        </section>
        <section><h3>{t("Pratinjau Sampul")}</h3><div className="customize-book-preview" style={{ "--preview-cover": selectedColor.color, "--preview-ribbon": selectedColor.ribbon } as CSSProperties}><div className="customize-preview-spine" /><div className="customize-preview-label">Journey<br />2026</div>{draft.bookStickers.map(sticker => { const Icon = stickerIcons[sticker.id]; return <span className={`customize-preview-sticker slot-${sticker.slot}`} key={sticker.id}><Icon size={16} /></span>; })}</div></section>
        <div className="customize-actions"><button type="button" className="customize-reset" disabled={saving} onClick={() => { const reset: typeof draft = { seasonMode: "auto", bookColor: "slate", bookStickers: [] }; setDraft(reset); void persist(reset); }}><RotateCcw size={14} />{t("Reset Default")}</button><button type="button" className="desk-primary" disabled={saving} onClick={() => void persist(draft)}>{saving ? t("Menyimpan...") : t("Simpan")}</button></div>
      </div>
    </DeskDialog>}
  </>;
}
