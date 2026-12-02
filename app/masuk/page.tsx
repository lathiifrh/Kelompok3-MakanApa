"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { Field, GoogleIcon } from "@/components/AuthFields";

export default function MasukPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<{ id?: string; pw?: string }>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const id = String(fd.get("id") ?? "").trim();
    const pw = String(fd.get("pw") ?? "");
    const next: { id?: string; pw?: string } = {};
    if (!id) next.id = "Isi email atau nomor WhatsApp.";
    if (pw.length < 8) next.pw = "Kata sandi minimal 8 karakter.";
    setErrors(next);
    if (Object.keys(next).length === 0) router.push("/stok");
  }

  return (
    <AuthShell footerLinks>
      <h1 className="text-center font-heading text-2xl font-bold">Masuk ke Akun</h1>
      <p className="mx-auto mt-2 max-w-[260px] text-center text-xs text-muted">
        Kelola kulkas dan masak hemat tanpa bahan pangan terbuang.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        <Field label="Email atau Nomor WhatsApp" name="id" icon={<Mail size={15} />} placeholder="nama@email.com | 0812xxxx" error={errors.id} />
        <Field label="Kata Sandi" name="pw" password icon={<Lock size={15} />} placeholder="Minimal 8 karakter" error={errors.pw} />
        <div className="flex items-center justify-between text-[11px]">
          <label className="flex items-center gap-2 text-ink">
            <input type="checkbox" className="h-3.5 w-3.5 accent-leaf" /> Ingat saya
          </label>
          <span className="font-semibold text-brand">Lupa kata sandi?</span>
        </div>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-hover">
          Masuk <ArrowRight size={15} />
        </button>
      </form>
      <div className="my-5 flex items-center gap-3 text-[10px] text-muted">
        <span className="h-px flex-1 bg-cream-dark" /> atau <span className="h-px flex-1 bg-cream-dark" />
      </div>
      <button type="button" onClick={() => router.push("/stok")} className="flex w-full items-center justify-center gap-2 py-1 text-xs font-medium text-ink">
        <GoogleIcon /> Lanjutkan dengan Google
      </button>
      <p className="mt-6 text-center text-[11px] text-muted">
        Belum punya akun?{" "}
        <Link href="/daftar" className="font-semibold text-leaf underline">Daftar Gratis</Link>
      </p>
    </AuthShell>
  );
}
