"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Clock, Flame, Info, RefreshCw, SlidersHorizontal, Users } from "lucide-react";
import { initialStock, recipeFilters, recipes } from "@/lib/data";

const pickable = ["bayam", "telur", "tempe", "tomat", "dada-ayam", "susu", "bawang-putih", "cabai", "kemangi"];
const defaultSelected = ["bayam", "telur", "tempe", "tomat", "dada-ayam"];

function stockName(id: string) {
  return initialStock.find((s) => s.id === id)?.name ?? id;
}
function shortName(id: string) {
  const n = stockName(id);
  return n.replace(" Segar", "").replace(" Ayam Negeri", "").replace("Daging Dada ", "").replace(" UHT Full Cream", " UHT").replace(" Merah Keriting", " Merah");
}

export function RecipeListClient() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const [selected, setSelected] = useState<string[]>(defaultSelected);
  const [filter, setFilter] = useState("Semua Resep");
  const [shuffle, setShuffle] = useState(0);

  const list = useMemo(() => {
    const sel = new Set(selected);
    const rows = recipes
      .filter((r) => (filter === "Semua Resep" ? true : r.tags.includes(filter)))
      .filter((r) => !q || r.title.toLowerCase().includes(q) || r.ingredients.some((i) => i.name.toLowerCase().includes(q)))
      .map((r) => {
        const tracked = r.ingredients.filter((i) => i.stockId);
        const have = tracked.filter((i) => sel.has(i.stockId!)).length;
        return { r, have, total: tracked.length, pct: tracked.length ? Math.round((have / tracked.length) * 100) : 0 };
      })
      .sort((a, b) => b.pct - a.pct);
    // "Refresh Rekomendasi": putar urutan hasil dengan skor sama
    return shuffle % 2 === 0 ? rows : [...rows].sort((a, b) => b.pct - a.pct || b.r.rating - a.r.rating);
  }, [selected, filter, q, shuffle]);

  function toggle(id: string) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Rekomendasi Resep</h1>
          <p className="mt-1 text-xs text-muted">Berdasarkan bahan yang kamu punya di kulkas &amp; dapur</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setSelected(defaultSelected)} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[11px] font-semibold shadow-soft">
            <SlidersHorizontal size={12} /> Atur Preferensi Rasa
          </button>
          <button onClick={() => setShuffle((n) => n + 1)} className="inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-2.5 text-[11px] font-semibold text-white shadow-soft">
            <RefreshCw size={12} /> Refresh Resep
          </button>
        </div>
      </div>

      {q && (
        <p className="text-xs text-muted">
          Hasil pencarian untuk <b className="text-ink">“{params.get("q")}”</b>
        </p>
      )}

      {/* Pilih bahan */}
      <section className="rounded-3xl bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="text-brand">🔥</span> Pilih bahan utama yang ingin dimasak:
          </div>
          <span className="rounded-full bg-brand-light px-3 py-1 text-[10px] font-semibold text-brand-dark">
            {initialStock.filter((s) => s.status === "soon").length} bahan prioritas Use Soon dipilih
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {pickable.map((id) => {
            const on = selected.includes(id);
            const soon = initialStock.find((s) => s.id === id)?.status === "soon";
            return (
              <button
                key={id}
                onClick={() => toggle(id)}
                aria-pressed={on}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                  on ? (soon ? "bg-brand text-white" : "bg-leaf text-white") : "bg-cream text-ink hover:bg-cream-dark"
                }`}
              >
                {on && <Check size={11} />} {shortName(id)}
                {on && soon && <span className="text-[9px] font-medium opacity-90">(Use Soon)</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Info size={11} /> Kombinasi ini menyelamatkan sekitar 690 gram makanan dari potensi terbuang bulan ini.
          </span>
          <button onClick={() => setSelected([])} className="font-semibold text-brand">Bersihkan Semua Pilihan</button>
        </div>
      </section>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {recipeFilters.map((f) => {
          const label = f === "Semua Resep" ? `Semua Resep (${filter === "Semua Resep" ? list.length : recipes.length})` : f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-[11px] font-semibold transition ${
                filter === f ? "bg-leaf text-white" : "bg-white text-ink shadow-soft hover:bg-cream"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {list.length === 0 ? (
        <div className="rounded-3xl bg-white p-10 text-center text-xs text-muted shadow-card">Belum ada resep yang cocok dengan filter ini.</div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map(({ r, have, total, pct }) => (
            <article key={r.slug} className="overflow-hidden rounded-3xl bg-white shadow-card">
              <Link href={`/resep/${r.slug}`} className={`relative flex h-40 items-center justify-center bg-gradient-to-br text-6xl ${r.gradient}`}>
                <span aria-hidden>{r.emoji}</span>
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-bold text-white ${r.badgeTone === "orange" ? "bg-brand" : "bg-leaf"}`}>
                  {r.badge}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white">
                  <Flame size={10} /> {r.kcal} Kkal
                </span>
              </Link>
              <div className="p-4">
                <h2 className="text-sm font-bold">{r.title}</h2>
                <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted">
                  <span className="inline-flex items-center gap-1"><Clock size={10} /> {r.minutes} menit</span>
                  <span className="inline-flex items-center gap-1"><Users size={10} /> {r.servings} Porsi</span>
                </div>
                <div className="mt-3 rounded-xl bg-leaf-light/60 p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-semibold">
                    <span className="text-leaf-dark">Bahan cocok {have}/{total}</span>
                    <span className="text-leaf">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full bg-leaf" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-leaf-dark">
                  <Link href={`/resep/${r.slug}`}>Lihat Resep &amp; Panduan</Link>
                  <Link href={`/resep/${r.slug}`} aria-label={`Buka ${r.title}`} className="flex h-7 w-7 items-center justify-center rounded-full bg-leaf-light text-leaf">
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <section className="flex flex-wrap items-center gap-4 rounded-3xl bg-brand-light p-5">
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white text-brand">🍽️</span>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold">Punya bahan lain yang belum tercatat?</div>
          <p className="text-[10px] text-muted">Kalau ini bahanmu belum ada di daftar, tambahkan dulu supaya rekomendasinya makin akurat.</p>
        </div>
        <Link href="/stok" className="rounded-full bg-white px-4 py-2 text-[11px] font-semibold shadow-soft">Tambah Cepat</Link>
        <Link href="/stok" className="rounded-full bg-brand px-4 py-2 text-[11px] font-semibold text-white">Pindai Bukti</Link>
      </section>
    </div>
  );
}
