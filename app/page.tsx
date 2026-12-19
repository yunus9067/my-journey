import { AuthForm } from "@/components/auth-form";
import { BrandLogo } from "@/components/brand-logo";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="auth-shell">
      <div className="auth-layout">
      <header className="brand-area"><BrandLogo /></header>
      <section className="intro-area">
        <div className="eyebrow"><span /> JOURNAL HARIAN</div>
        <h1>Atur Harimu<br className="heading-break" /> <span className="heading-end">Lebih Seru <Sparkles className="heading-sparkle" size={31} aria-hidden="true" /></span></h1>
        <p>Tracker kegiatan, jadwal belajar, dan catatan cepat dalam satu buku journey yang hangat.</p>
      </section>
      <aside className="preview-area"><DashboardPreview /></aside>
      <div className="form-area"><AuthForm /></div>
      </div>
    </main>
  );
}
