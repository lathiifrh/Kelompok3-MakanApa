import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Check,
  Clock,
  ClipboardList,
  Leaf,
  PlayCircle,
  Salad,
  Sparkles,
  Star,
  User,
  Utensils,
  Wheat,
  Egg,
  Carrot,
  Plus,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { landingRecipes } from "@/lib/data";

const nav = [
  { href: "#top", label: "Home", active: true },
  { href: "#features", label: "Features" },
  { href: "#how", label: "How It Works" },
  { href: "#resep", label: "Resep Cerdas" },
];

const pantry = [
  { name: "Wortel Organik", meta: "500 gr • Lemari Sayur", tone: "fresh", label: "Fresh", note: "Kedaluwarsa", days: "5 Hari" },
  { name: "Dada Ayam Fillet", meta: "250 gr • Chiller Atas", tone: "soon", label: "Use Soon", note: "Prioritas Masak", days: "Besok" },
  { name: "Susu UHT Full Cream", meta: "1 Kotak (950ml)", tone: "fresh", label: "Fresh", note: "Kedaluwarsa", days: "2 Hari" },
  { name: "Roti Tawar Gandum", meta: "2 Lembar • Meja Dapur", tone: "expired", label: "Expired", note: "Telah Lewat", days: "Kemarin" },
] as const;

const toneBox = {
  fresh: "bg-cream-light",
  soon: "bg-brand-light/60",
  expired: "bg-red-50",
};
const toneBadge = {
  fresh: "bg-leaf-light text-leaf",
  soon: "bg-amber-100 text-amber-700",
  expired: "bg-red-100 text-red-600",
};

export default function LandingPage() {
  return (
    <div id="top" className="bg-cream">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-cream-dark/60 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo size={30} />
          <nav className="hidden items-center gap-8 text-xs font-medium md:flex">
            {nav.map((n) => (
              <a key={n.label} href={n.href} className={n.active ? "font-semibold text-leaf" : "text-ink hover:text-leaf"}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/daftar" className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-soft hover:bg-brand-hover">
              Mulai Sekarang
            </Link>
            <Link href="/masuk" aria-label="Masuk" className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-white">
              <User size={14} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-glow">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-heading text-5xl font-bold leading-[1.1] md:text-6xl">
              Bahan Ada,
              <br />
              <span className="text-brand">Bingung Masak</span> Apa?
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Kelola stok bahan makananmu, temukan resep yang sesuai, dan kurangi makanan terbuang bersama MakanApa.
              Cocok untuk anak kos hingga dapur keluarga.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/stok" className="inline-flex items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-soft hover:bg-brand-hover">
                Jelajahi Fitur
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand">
                  <ArrowRight size={16} />
                </span>
              </Link>
              <a href="#how" className="inline-flex items-center gap-2 rounded-full bg-leaf-light px-5 py-3 text-xs font-semibold text-leaf">
                <PlayCircle size={14} /> Lihat Cara Kerja
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-soft">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf-light text-leaf"><Salad size={16} /></span>
                <div>
                  <div className="text-sm font-bold">12.000+</div>
                  <div className="text-[10px] text-muted">Bahan Terselamatkan</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-soft">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-light text-brand"><Star size={16} /></span>
                <div>
                  <div className="text-sm font-bold">4.9 / 5.0</div>
                  <div className="text-[10px] text-muted">Mahasiswa &amp; Ibu Kost</div>
                </div>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-[28px] shadow-card">
            <Image src="/images/kulkas.png" alt="Bahan makanan tersimpan rapi dalam wadah di kulkas" width={307} height={207} priority className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Fitur utama */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-20">
        <div className="text-center">
          <div className="text-[10px] font-bold uppercase tracking-widest text-leaf">Fitur Utama</div>
          <h2 className="mx-auto mt-3 max-w-xl font-heading text-3xl font-bold md:text-4xl">Masak Lebih Mudah, Bahan Nggak Terbuang</h2>
          <p className="mx-auto mt-3 max-w-lg text-xs text-muted">
            Tiga pilar pintar MakanApa yang dirancang khusus untuk memandu kamu memasak lezat tanpa beban belanja berlebih.
          </p>
        </div>

        {/* 1: stok */}
        <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-bold">Stok Terkelola, Bahan Nggak Terbuang</h3>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted">
              Catat bahan makanan yang kamu punya, pantau tanggal kedaluwarsa secara visual, dan tandai bahan yang perlu segera diolah sebelum terbuang percuma.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-leaf">
              <BellRing size={14} /> Notifikasi otomatis saat bahan mendekati masa kedaluwarsa
            </p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold">
                Kulkas &amp; Dapur Saya
                <span className="rounded-full bg-cream px-2 py-0.5 text-[10px] font-medium text-muted">4 Item</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-leaf px-3 py-1.5 text-[10px] font-semibold text-white">
                <Plus size={11} /> Tambah Bahan
              </span>
            </div>
            <ul className="space-y-2.5">
              {pantry.map((p) => (
                <li key={p.name} className={`flex items-center justify-between rounded-xl px-3.5 py-3 ${toneBox[p.tone]}`}>
                  <div>
                    <div className="text-xs font-semibold">{p.name}</div>
                    <div className="text-[10px] text-muted">{p.meta}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right text-[9px] text-muted">
                      {p.note}
                      <div className="text-[11px] font-bold text-ink">{p.days}</div>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${toneBadge[p.tone]}`}>{p.label}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2: resep */}
        <div id="resep" className="mt-20 grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="order-2 rounded-3xl bg-white p-5 shadow-card md:order-1">
            <div className="mb-4 flex flex-wrap gap-2 text-[10px] font-medium">
              <span className="rounded-full bg-leaf px-3 py-1.5 text-white">Semua</span>
              {["Cepat (<20 mnt)", "Ramah Anak Kos", "Rendah Kalori"].map((c) => (
                <span key={c} className="rounded-full bg-cream px-3 py-1.5 text-ink">{c}</span>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {landingRecipes.map((r) => (
                <div key={r.title} className="overflow-hidden rounded-2xl bg-cream-light shadow-soft">
                  <div className={`relative flex h-28 items-center justify-center bg-gradient-to-br text-5xl ${r.gradient}`}>
                    <span aria-hidden>{r.emoji}</span>
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold">
                      <Star size={9} className="fill-amber-400 text-amber-400" /> {r.rating}
                    </span>
                  </div>
                  <div className="p-3">
                    <span className="rounded-full bg-brand-light px-2 py-0.5 text-[9px] font-semibold text-brand">{r.badge}</span>
                    <div className="mt-2 text-xs font-bold">{r.title}</div>
                    <p className="mt-1 text-[10px] leading-snug text-muted">{r.desc}</p>
                    <div className="mt-3 flex items-center justify-between text-[10px]">
                      <span className="inline-flex items-center gap-1 text-muted"><Clock size={10} /> {r.minutes} mnt</span>
                      <Link href="/resep" className="font-semibold text-leaf">Lihat Resep →</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="font-heading text-xl font-bold text-brand">Bahan Ada, Tinggal Cari Resepnya aja!</h3>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted">
              Temukan rekomendasi masakan lezat yang dipersonalisasi berdasarkan bahan yang kamu miliki di dapur, mendahulukan bahan yang perlu segera diolah, serta menyesuaikan waktu memasakmu.
            </p>
            <p className="mt-4 text-xs font-semibold text-brand">Rekomendasi resep cerdas otomatis terupdate setiap hari</p>
          </div>
        </div>

        {/* 3: panduan */}
        <div className="mt-20 grid items-center gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-bold">Masak Gampang, Nutrisi Tetap Terjaga</h3>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted">
              Ikuti langkah memasak ringkas dengan estimasi waktu terukur, panduan porsi fleksibel, dan uraian nilai gizi lengkap dari setiap menu favoritmu.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-leaf">
              <Check size={14} /> Takaran gizi terverifikasi panduan gizi selimbang
            </p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-leaf">Panduan Memasak</div>
                <div className="mt-0.5 text-sm font-bold">Tumis Brokoli Wortel Saus Tiram</div>
              </div>
              <span className="rounded-full bg-cream px-2.5 py-1 text-[9px] text-muted">Estimasi: 15 menit • 2 Porsi</span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 text-center">
              {[["180", "Kkal Kalori"], ["6g", "Protein"], ["14g", "Karbohidrat"], ["4g", "Lemak Sehat"]].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-leaf-light py-2.5">
                  <div className="text-sm font-bold text-leaf-dark">{v}</div>
                  <div className="text-[9px] text-muted">{l}</div>
                </div>
              ))}
            </div>
            <ol className="mt-4 space-y-2">
              {[
                "Cuci bersih brokoli dan wortel, lalu potong menyerong sesuai selera.",
                "Tumis 2 siung bawang putih cincang hingga harum dengan sedikit minyak kelapa.",
                "Masukkan sayuran, beri 1 sdm saus tiram dan 30 ml air. Masak 5 menit hingga renyah gurih.",
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl bg-cream-light px-3 py-2.5 text-[11px]">
                  <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-leaf text-[10px] font-bold text-white">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Cara kerja */}
      <section id="how" className="bg-cream-light">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-leaf">Cara Kerja</div>
            <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl">Stok Bahan Jadi Menu Masakan</h2>
            <p className="mx-auto mt-3 max-w-md text-xs text-muted">
              3 langkah sederhana untuk hemat uang belanja, jaga kebersihan kulkas, dan stop buang makanan berharga.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", t: "Catat Bahanmu", d: "Masukkan bahan yang tersedia di dapurmu secara manual atau scan struk belanja mingguanmu sekali sentuh.", foot: "Selesai dalam 30 detik", icon: <ClipboardList size={16} />, tone: "bg-leaf-light text-leaf", ft: "text-leaf-dark" },
              { n: "02", t: "Pilih Resep Cerdas", d: "Sistem otomatis memilih resep lezat yang mengutamakan bahan berkategori Use Soon agar tidak membusuk.", foot: "Rekomendasi tanpa mikir", icon: <Sparkles size={16} />, tone: "bg-brand-light text-brand", ft: "text-brand" },
              { n: "03", t: "Mulai Memasak", d: "Siapkan masakan lezat dan bergizi dengan mengikuti instruksi langkah demi langkah yang ramah pemula.", foot: "Zero food waste tercapai", icon: <Utensils size={16} />, tone: "bg-leaf-soft text-leaf-dark", ft: "text-leaf-dark" },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl bg-white p-6 shadow-soft">
                <div className="flex items-start justify-between">
                  <span className="font-heading text-4xl font-bold text-leaf-soft">{s.n}</span>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.tone}`}>{s.icon}</span>
                </div>
                <div className="mt-4 text-sm font-bold">{s.t}</div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">{s.d}</p>
                <div className={`mt-4 border-t border-cream-dark pt-3 text-[10px] font-semibold ${s.ft}`}>{s.foot}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-br from-leaf-dark to-leaf p-8 text-white shadow-card md:flex-row md:items-center md:p-10">
          <div className="max-w-md">
            <h2 className="font-heading text-2xl font-bold md:text-3xl">Siap Selamatkan Isi Kulkasmu Hari Ini?</h2>
            <p className="mt-3 text-xs text-white/85">
              Bergabung bersama ribuan mahasiswa dan keluarga cerdas yang telah memangkas pengeluaran makanan hingga 40%.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/daftar" className="rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-hover">Mulai Tanpa Unduh</Link>
            <Link href="/masuk" className="rounded-full border border-brand px-5 py-2.5 text-xs font-semibold text-brand-soft hover:bg-white/10">Kembali ke Atas</Link>
          </div>
        </div>
      </section>

      {/* Strip + footer */}
      <div className="bg-gradient-to-r from-cream-light to-brand-soft/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 text-[10px] text-ink">
          <Logo size={22} />
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <span className="inline-flex items-center gap-1.5"><Carrot size={12} className="text-brand" /> Sayuran Segar</span>
            <span className="inline-flex items-center gap-1.5"><Egg size={12} className="text-amber-500" /> Protein Pilihan</span>
            <span className="inline-flex items-center gap-1.5"><Wheat size={12} className="text-leaf" /> Bumbu Dapur</span>
          </div>
          <span className="text-muted">© 2026 MakanApa. All rights reserved.</span>
        </div>
      </div>

      <footer className="bg-glow">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo size={28} />
            <p className="mt-3 text-xs font-semibold">Masak Lebih Cerdas, Kurangi Food Waste.</p>
            <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-muted">
              Solusi rumah kantong dan ramah bumi untuk anak kost hingga pengelola dapur rumah tangga modern.
            </p>
          </div>
          <div>
            <div className="text-xs font-bold">Navigasi</div>
            <ul className="mt-3 space-y-2 text-[11px] text-muted">
              {["Home", "Features", "How It Works", "Resep Cerdas"].map((l) => (
                <li key={l}><a href={l === "Home" ? "#top" : l === "Features" ? "#features" : l === "How It Works" ? "#how" : "#resep"} className="hover:text-leaf">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold">Aksi Hijau</div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Mari selamatkan bahan makanan berharga di kulkasmu hari ini sebelum terbuang percuma.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-leaf">
              <Leaf size={12} /> Gerakan Sadar Pangan Bersama
            </p>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-cream-dark px-5 py-5 text-[10px] text-muted">
          <span>© 2025 MakanApa? Hak Cipta Dilindungi.</span>
          <div className="flex gap-5">
            <span>Kebijakan Privasi</span>
            <span>Syarat &amp; Ketentuan</span>
            <span>Hubungi Kami</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
