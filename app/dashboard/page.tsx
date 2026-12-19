import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      <BrandLogo />
      <section className="dashboard-card">
        <span className="dashboard-icon"><BookOpen size={32} aria-hidden="true" /></span>
        <h1>Login berhasil!</h1>
        <p>Halaman buku journey akan dibangun di tahap berikutnya.</p>
        <Link className="primary-button" href="/"><ArrowLeft size={18} /> Kembali / Logout</Link>
      </section>
    </main>
  );
}
