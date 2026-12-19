"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useDesk } from "@/lib/use-desk";

export function JourneyPlaceholder() {
  const { data } = useDesk();
  return (
    <div className="desk-root" data-theme={data?.theme ?? "light"}>
      <header className="desk-header"><div className="desk-header-inner"><Link href="/dashboard" className="brand-link"><BrandLogo /></Link></div></header>
      <main className="journey-main">
        <section className="journey-placeholder">
          <span className="journey-placeholder-icon"><BookOpen size={32} /></span>
          <h1>Buku Journey Terbuka</h1>
          <p>Kalender penanda tanggal, checklist harian, jadwal belajar, dan catatan akan hadir di tahap berikutnya.</p>
          <Link className="desk-primary" href="/dashboard"><ArrowLeft size={18} /> Kembali ke Meja Belajar</Link>
        </section>
      </main>
    </div>
  );
}
