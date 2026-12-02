"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChefHat,
  Clock,
  Lightbulb,
  Play,
  Share2,
  ShieldCheck,
  Star,
  Users,
  Utensils,
} from "lucide-react";
import { initialStock, type Recipe } from "@/lib/data";

const options = [1, 2, 4];

function fmt(n: number) {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r).replace(".", ",");
}

export function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.servings);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  const inStock = (stockId?: string) => {
    if (!stockId) return null;
    const s = initialStock.find((x) => x.id === stockId);
    return s && s.status !== "expired" ? s : null;
  };

  const tracked = recipe.ingredients.filter((i) => i.stockId);
  const availablePct = tracked.length
    ? Math.round((tracked.filter((i) => inStock(i.stockId)).length / tracked.length) * 100)
    : 0;
  const totalMinutes = recipe.steps.reduce((s, x) => s + x.minutes, 0);
  const proteinPct = Math.min(100, Math.round((recipe.protein / 50) * 100));

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-3 text-[11px]">
        <Link href="/resep" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-semibold shadow-soft">
          <ArrowLeft size={12} /> Rekomendasi Resep
        </Link>
        <span className="text-muted">Rekomendasi Resep ›</span>
        <span className="font-semibold">{recipe.title}</span>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setSaved((s) => !s)} aria-label="Simpan resep" aria-pressed={saved} className={`flex h-8 w-8 items-center justify-center rounded-full shadow-soft ${saved ? "bg-leaf text-white" : "bg-white"}`}>
            <Bookmark size={13} />
          </button>
          <button
            aria-label="Bagikan resep"
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.clipboard) navigator.clipboard.writeText(window.location.href);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-soft"
          >
            <Share2 size={13} />
          </button>
        </div>
      </div>

      {/* Hero */}
      <section className="grid gap-6 rounded-3xl bg-white p-5 shadow-card md:grid-cols-[1fr_1.2fr] md:p-6">
        <div className={`flex h-64 items-center justify-center rounded-2xl bg-gradient-to-br text-8xl md:h-auto md:min-h-64 ${recipe.gradient}`}>
          <span aria-hidden>{recipe.emoji}</span>
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-heading text-3xl font-bold leading-tight">{recipe.title}</h1>
          <p className="mt-3 text-xs leading-relaxed text-muted">{recipe.description}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5"><Clock size={12} /> {recipe.minutes} Menit</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5"><Users size={12} /> {servings} Porsi</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5"><ChefHat size={12} /> Tingkat: {recipe.level}</span>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <b>{recipe.rating}</b>
            <span className="text-muted">({recipe.reviews} Ulasan)</span>
          </div>
          <a href="#panduan" className="mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-sm font-semibold text-white shadow-card hover:bg-brand-hover">
            Mulai Memasak Sekarang
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand"><Play size={13} className="fill-brand" /></span>
          </a>
          <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-leaf">
            <ShieldCheck size={13} /> {availablePct}% bahan tersedia di kulkasmu
          </div>
        </div>
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5">
          {/* Bahan */}
          <section className="rounded-3xl bg-white p-5 shadow-card md:p-6">
            <div className="text-sm font-bold">Bahan-Bahan yang Dibutuhkan</div>
            <p className="text-[10px] text-muted">Porsi bahan akan otomatis menyesuaikan kebutuhanmu</p>
            <div className="mt-3 flex gap-2">
              {options.map((o) => (
                <button
                  key={o}
                  onClick={() => setServings(o)}
                  className={`rounded-lg px-3.5 py-1.5 text-[11px] font-semibold transition ${
                    servings === o ? "bg-leaf text-white" : "bg-cream text-ink hover:bg-cream-dark"
                  }`}
                >
                  {o} Porsi
                </button>
              ))}
            </div>
            <ul className="mt-4 space-y-2">
              {recipe.ingredients.map((ing, idx) => {
                const stock = inStock(ing.stockId);
                const soon = stock?.status === "soon";
                const on = checked[idx] ?? !!stock;
                return (
                  <li key={ing.name} className="flex items-center gap-3 rounded-xl bg-cream-light px-3 py-3">
                    <button
                      onClick={() => setChecked((c) => ({ ...c, [idx]: !on }))}
                      aria-label={`Tandai ${ing.name}`}
                      aria-pressed={on}
                      className={`flex h-4 w-4 flex-none items-center justify-center rounded border ${on ? "border-leaf bg-leaf text-white" : "border-cream-dark bg-white"}`}
                    >
                      {on && <Check size={11} strokeWidth={3} />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold">
                        {fmt(ing.perServing * servings)} {ing.unit} {ing.name}
                      </div>
                      <div className="text-[10px] text-muted">{ing.note}</div>
                    </div>
                    {stock ? (
                      <span className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${soon ? "bg-leaf-light text-leaf-dark" : "bg-leaf-light text-leaf"}`}>
                        Ada di stok{soon ? " (Use Soon)" : ""}
                      </span>
                    ) : (
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[9px] font-semibold text-muted">Perlu dibeli</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Panduan */}
          <section id="panduan" className="scroll-mt-6 rounded-3xl bg-white p-5 shadow-card md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-wider text-brand">Panduan Dapur</div>
                <h2 className="text-lg font-bold font-heading">
                  {recipe.steps.length} Langkah Cepat (Estimasi {recipe.minutes} Menit)
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-light px-3 py-1 text-[10px] font-semibold text-leaf">
                <Utensils size={11} /> Anti Gagal
              </span>
            </div>
            <ol className="mt-4 space-y-3">
              {recipe.steps.map((s, i) => {
                const done = !!doneSteps[i];
                return (
                  <li key={s.title}>
                    <button
                      onClick={() => setDoneSteps((d) => ({ ...d, [i]: !done }))}
                      className={`flex w-full items-start gap-3 rounded-2xl bg-cream-light p-4 text-left transition ${done ? "opacity-60" : ""}`}
                    >
                      <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold text-white ${done ? "bg-leaf-soft" : "bg-leaf"}`}>
                        {done ? <Check size={13} /> : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold ${done ? "line-through" : ""}`}>{s.title}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] text-muted"><Clock size={10} /> {s.minutes} mnt</span>
                        </span>
                        <span className="mt-1 block text-[11px] leading-relaxed text-muted">{s.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-[10px] text-muted">Total waktu langkah: {totalMinutes} menit. Ketuk langkah untuk menandainya selesai.</p>
          </section>
        </div>

        {/* Samping */}
        <div className="space-y-5">
          <section className="rounded-3xl bg-white p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-bold">Estimasi Nutrisi</div>
                <p className="text-[10px] text-muted">Terverifikasi panduan gizi seimbang per 1 porsi saji</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              {[
                { v: recipe.kcal, u: "", l: "Kkal Kalori", tag: "Energi Cukup", box: "bg-cream-light", tagBox: "bg-leaf-light text-leaf-dark" },
                { v: recipe.protein, u: "g", l: "Protein", tag: "Tinggi Protein", box: "bg-leaf-light/60", tagBox: "bg-leaf-soft text-leaf-dark" },
                { v: recipe.carbs, u: "g", l: "Karbohidrat", tag: "Rendah Karbo", box: "bg-cream-light", tagBox: "bg-leaf-light text-leaf-dark" },
                { v: recipe.fat, u: "g", l: "Lemak Sehat", tag: "Omega & Lemak", box: "bg-brand-light/60", tagBox: "bg-brand-soft text-brand-dark" },
              ].map((n) => (
                <div key={n.l} className={`rounded-2xl p-3 ${n.box}`}>
                  <div className="font-heading text-2xl font-bold">{n.v}{n.u}</div>
                  <div className="text-[10px] text-muted">{n.l}</div>
                  <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${n.tagBox}`}>{n.tag}</span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-[10px] font-semibold">
                <span>Kebutuhan Protein Harian</span>
                <span className="text-leaf">{proteinPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-cream">
                <div className="h-full rounded-full bg-leaf" style={{ width: `${proteinPct}%` }} />
              </div>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-leaf-light px-3 py-2.5 text-[10px] leading-relaxed text-leaf-dark">
              <ShieldCheck size={13} className="mt-0.5 flex-none" />
              <span>Kaya kandungan zat besi &amp; vitamin A alami dari bahan segar untuk daya tahan tubuh anak kost &amp; keluarga.</span>
            </div>
          </section>

          <section className="rounded-3xl bg-brand-light p-5">
            <div className="flex items-start gap-2.5 text-brand">
              <Lightbulb size={16} className="mt-0.5 flex-none" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider">Tips Anti Gagal</div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink/80">{recipe.tip}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
