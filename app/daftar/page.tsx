"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { Field, GoogleIcon } from "@/components/AuthFields";

type Errors = { name?: string; email?: string; pw?: string; terms?: string };

export default function DaftarPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const pw = String(fd.get("pw") ?? "");
    const terms = fd.get("terms") === "on";
    const next: Errors = {};
    if (!name) next.name = "Nama lengkap wajib diisi.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Format email belum benar.";
    if (pw.length < 8) next.pw = "Kata sandi minimal 8 karakter.";
    if (!terms) next.terms = "Setujui Syarat & Privasi untuk melanjutkan.";
    setErrors(next);
    if (Object.keys(next).length === 0) router.push("/stok");
  }

  return (
    <AuthShell>
      <h1 className="text-center font-heading text-[28px] font-bold leading-tight">Daftar Akun Baru</h1>
      <p className="mx-auto mt-2 max-w-[260px] text-center text-xs text-muted">
        Kelola stok dapur, cegah mubazir, dan nikmati inspirasi resep hemat.
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
        <Field label="Nama Lengkap" name="name" icon={<User size={15} />} placeholder="Nama lengkap kamu" error={errors.name} />
        <Field label="Email" name="email" type="email" icon={<Mail size={15} />} placeholder="nama@email.com" error={errors.email} />
        <Field label="Kata Sandi" name="pw" password icon={<Lock size={15} />} placeholder="Minimal 8 karakter" error={errors.pw} />
        <div>
          <label className="flex items-center gap-2 text-[11px] text-ink">
            <input type="checkbox" name="terms" className="h-3.5 w-3.5 accent-leaf" />
            <span>
              Saya menyetujui <b className="text-leaf">Syarat</b> &amp; <b className="text-leaf">Privasi</b> MakanApa?.
            </span>
          </label>
          {errors.terms && <span className="mt-1 block text-[11px] text-red-600">{errors.terms}</span>}
        </div>
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-hover">
          Daftar Sekarang <ArrowRight size={15} />
        </button>
      </form>
      <div className="my-4 flex items-center gap-3 text-[10px] text-muted">
        <span className="h-px flex-1 bg-cream-dark" /> atau <span className="h-px flex-1 bg-cream-dark" />
      </div>
      <button type="button" onClick={() => router.push("/stok")} className="flex w-full items-center justify-center gap-2 py-1 text-xs font-medium text-ink">
        <GoogleIcon /> Daftar dengan Google
      </button>
      <p className="mt-6 text-center text-[11px] text-muted">
        Sudah punya akun?{" "}
        <Link href="/masuk" className="font-semibold text-leaf underline">Masuk</Link>
      </p>
    </AuthShell>
  );
}
