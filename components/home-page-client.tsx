"use client";

import { useLanguage } from "@/hooks/use-language";
import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";
import { AuthJournalShell } from "@/components/auth-journal-shell";
import { APP_NAME } from "@/config/constants";

export function HomePageClient() {
  const { t } = useLanguage();
  return (
    <AuthJournalShell>
      <div className="auth-layout">
        <header className="brand-area"><BrandLogo /></header>
        <section className="intro-area">
          <div className="eyebrow"><span /> {t("JOURNAL HARIAN")}</div>
          <h1>
            {APP_NAME}
            <br className="heading-break" />{" "}
            <span className="heading-end">
              <span className="heading-highlight">{t("Lebih Seru")}</span>{" "}
              <Sparkles className="heading-sparkle" size={31} aria-hidden="true" />
            </span>
          </h1>
          <p>{t("Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.")}</p>
        </section>
        <aside className="preview-area"><DashboardPreview /></aside>
        <div className="form-area"><AuthForm /></div>
      </div>
    </AuthJournalShell>
  );
}
