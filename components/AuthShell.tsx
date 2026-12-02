import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";

export function AuthShell({ children, footerLinks }: { children: React.ReactNode; footerLinks?: boolean }) {
  return (
    <div className="bg-glow flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <Logo size={30} />
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-leaf">
          <ArrowLeft size={14} /> Kembali ke Beranda
        </Link>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-10">
        <div className="w-full max-w-[400px] rounded-3xl bg-white p-8 shadow-card">{children}</div>
        {footerLinks && (
          <div className="mt-5 flex gap-4 text-[11px] text-muted">
            <span>Bantuan Masuk</span>
            <span>•</span>
            <span>Kebijakan Privasi</span>
          </div>
        )}
      </main>
      <footer className="pb-6 text-center text-[11px] text-ink/80">
        © 2025 MakanApa? Indonesia. &nbsp;•&nbsp; Mencegah food waste dari dapur kost hingga keluarga.
      </footer>
    </div>
  );
}
