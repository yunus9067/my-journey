import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/reset-password-form";

export const dynamic = "force-dynamic";

export default function ResetPasswordPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-[#f7f4ec]">
      <div className="w-full max-w-md rounded-2xl border border-[#e6dfd1] bg-[#fffdf8] p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-[#2f2c27] mb-2">
          Atur Ulang Password
        </h1>
        <p className="text-sm text-[#6b6356] mb-6">
          Masukkan password baru untuk akun CloudsDays kamu.
        </p>
        <Suspense fallback={<p className="text-sm text-[#6b6356]">Memuat...</p>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </main>
  );
}