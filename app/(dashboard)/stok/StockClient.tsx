"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Archive,
  Check,
  Clock,
  Lightbulb,
  Plus,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { initialStock, locations, type StockItem, type StockStatus } from "@/lib/data";

type Filter = "all" | StockStatus;

const statusUi: Record<StockStatus, { label: string; chip: string; text: string }> = {
  fresh: { label: "Fresh", chip: "bg-leaf-light text-leaf", text: "text-muted" },
  soon: { label: "Use Soon", chip: "bg-amber-100 text-amber-700", text: "text-brand-dark" },
  expired: { label: "Expired", chip: "bg-red-100 text-red-600", text: "text-red-600" },
};

const rank: Record<StockStatus, number> = { soon: 0, fresh: 1, expired: 2 };

export function StockClient() {
  const [items, setItems] = useState<StockItem[]>(initialStock);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);

  const counts = useMemo(() => {
    const c = { all: items.length, fresh: 0, soon: 0, expired: 0 };
    items.forEach((i) => (c[i.status] += 1));
    return c;
  }, [items]);

  const visible = useMemo(
    () =>
      items
        .map((it, idx) => ({ it, idx }))
        .filter(({ it }) => filter === "all" || it.status === filter)
        .sort((a, b) => rank[a.it.status] - rank[b.it.status] || a.idx - b.idx)
        .map(({ it }) => it),
    [items, filter],
  );

  const soonNames = items.filter((i) => i.status === "soon").map((i) => i.name.split(" ")[0]);
  const usable = counts.all === 0 ? 0 : Math.round(((counts.all - counts.expired) / counts.all) * 100);
  const donut = (() => {
    if (counts.all === 0) return "#e5e1d6 0 100%";
    const a = (counts.fresh / counts.all) * 100;
    const b = a + (counts.soon / counts.all) * 100;
    return `var(--color-leaf) 0 ${a}%, #f59e0b ${a}% ${b}%, #ef4444 ${b}% 100%`;
  })();

  function togglePriority(id: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, priority: !i.priority } : i)));
  }
  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }
  function add(item: StockItem) {
    setItems((prev) => [item, ...prev]);
  }

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: `Semua (${counts.all})` },
    { key: "fresh", label: `Fresh (${counts.fresh})` },
    { key: "soon", label: `Use Soon (${counts.soon})` },
    { key: "expired", label: `Kedaluwarsa (${counts.expired})` },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Stok Bahan</h1>
          <p className="mt-1 text-xs text-muted">Kelola persediaan bahan di dapur dan kulkasmu agar tidak terbuang sia-sia.</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-xs font-semibold text-white shadow-card hover:bg-brand-hover"
        >
          <Plus size={14} /> Tambah Bahan
        </button>
      </div>

      {/* Ringkasan */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-card">
          <div className="flex items-start justify-between text-[11px] text-muted">
            Total Bahan Terdata
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-leaf-light text-leaf"><Archive size={14} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-heading text-6xl font-bold">{counts.all}</span>
            <span className="text-sm text-muted">Item</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="inline-flex items-center gap-1 font-semibold text-leaf"><Check size={11} /> {usable}% Kondisi Prima</span>
            <span className="text-muted">Pantry &amp; Kulkas</span>
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-white to-brand-light p-5 shadow-card">
          <div className="flex items-start justify-between text-[11px] font-semibold text-brand">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /> Use Soon (Prioritas)</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-white"><Clock size={14} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-heading text-6xl font-bold">{counts.soon}</span>
            <span className="text-sm text-muted">Bahan Masak</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="rounded-full bg-white px-2.5 py-1 font-semibold text-brand-dark shadow-soft">Perlu diolah segera!</span>
            <span className="text-muted">1–2 Hari</span>
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-white to-red-50 p-5 shadow-card">
          <div className="flex items-start justify-between text-[11px] font-semibold text-brand-dark">
            Bahan Kedaluwarsa
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100 text-red-500"><AlertTriangle size={14} /></span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-heading text-6xl font-bold">{counts.expired}</span>
            <span className="text-sm text-muted">Bahan</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px]">
            <span className="rounded-full bg-red-100 px-2.5 py-1 font-semibold text-red-600">Perlu Dibuang / Kompos</span>
            <span className="text-muted">Estimasi Rp 6.500</span>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-soft">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-4 py-2 text-[11px] font-semibold transition ${
                filter === f.key ? "bg-leaf text-white" : "text-ink hover:bg-cream"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap gap-2 text-[10px] font-medium">
          {["Chiller (8)", "Freezer (3)", "Rak Pantry (7)"].map((l) => (
            <span key={l} className="rounded-full bg-white px-3 py-1.5 shadow-soft">{l}</span>
          ))}
        </div>
      </div>

      {/* Daftar */}
      <section className="rounded-3xl bg-white p-5 shadow-card md:p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm font-bold">Daftar Bahan Makanan</div>
            <div className="text-[11px] text-muted">Diurutkan berdasarkan prioritas kedaluwarsa terdekat</div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-[10px] font-medium">
            Kedaluwarsa Terdekat <SlidersHorizontal size={11} />
          </span>
        </div>

        <ul className="mt-4 divide-y divide-cream-dark/70">
          {visible.length === 0 && (
            <li className="py-10 text-center text-xs text-muted">Belum ada bahan di kategori ini.</li>
          )}
          {visible.map((it) => {
            const ui = statusUi[it.status];
            const expired = it.status === "expired";
            return (
              <li key={it.id} className="flex flex-wrap items-center gap-3 py-3.5">
                <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-lg ${expired ? "bg-red-50" : it.status === "soon" ? "bg-brand-light" : "bg-leaf-light"}`}>
                  {it.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`truncate text-sm font-semibold ${expired ? "line-through" : ""}`}>{it.name}</span>
                    {it.badge && (
                      <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${expired ? "bg-red-100 text-red-600" : "bg-red-50 text-red-500"}`}>
                        {it.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-muted">{it.qty} • {it.location}</div>
                </div>
                <div className={`text-right text-[10px] ${ui.text}`}>
                  <div className="font-bold">{it.remaining}</div>
                  <div className="text-muted">{it.exp}</div>
                </div>
                <span className={`w-16 rounded-full px-2.5 py-1 text-center text-[10px] font-semibold ${ui.chip}`}>{ui.label}</span>
                {expired ? (
                  <button onClick={() => remove(it.id)} aria-label={`Hapus ${it.name}`} className="flex h-6 w-11 items-center justify-center text-red-500 hover:text-red-700">
                    <Trash2 size={15} />
                  </button>
                ) : (
                  <button
                    role="switch"
                    aria-checked={it.priority}
                    aria-label={`Prioritas masak ${it.name}`}
                    onClick={() => togglePriority(it.id)}
                    className={`relative h-6 w-11 flex-none rounded-full transition ${it.priority ? "bg-brand" : "bg-cream-dark"}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${it.priority ? "left-[22px]" : "left-0.5"}`} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        {counts.soon > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-brand-light p-4">
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand text-white"><Utensils size={16} /></span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold">Ada {counts.soon} bahan berkategori Use Soon yang siap dimasak hari ini!</div>
              <p className="mt-0.5 text-[10px] text-muted">
                {soonNames.join(", ")} bisa disulap jadi “Tumis Bayam Bawang Gurih” atau “Orek Tempe Telur”.
              </p>
            </div>
            <Link href="/resep" className="inline-flex items-center gap-2 rounded-full bg-brand-deeper px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-dark">
              Cari Resep dari Bahan Ini <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </section>

      {/* Bawah */}
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl bg-white p-5 shadow-card">
          <div className="text-sm font-bold">Trik Simpan Bahan Pekan Ini</div>
          <div className="relative mt-3 flex h-40 items-end overflow-hidden rounded-2xl bg-gradient-to-br from-leaf to-leaf-dark p-4">
            <div aria-hidden className="absolute right-4 top-3 text-6xl opacity-70">🥬🥕🍅</div>
            <p className="relative max-w-xs text-sm font-bold text-white">
              Bungkus pangkal bayam dengan tisu dapur agar segar hingga 5 hari.
            </p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-leaf">
            <Lightbulb size={12} /> Lihat 12 Tips ›
          </span>
        </section>
        <section className="rounded-3xl bg-white p-5 shadow-card">
          <div className="flex items-center justify-between text-sm font-bold">
            Stok Dapur <RefreshCw size={13} className="text-muted" />
          </div>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-28 w-28 flex-none rounded-full" style={{ background: `conic-gradient(${donut})` }}>
              <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-white">
                <span className="font-heading text-2xl font-bold">{usable}%</span>
                <span className="text-[9px] text-muted">Layak Olah</span>
              </div>
            </div>
            <ul className="space-y-2 text-[11px]">
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-leaf" /><b>{counts.fresh}</b> Bahan Segar</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-500" /><b>{counts.soon}</b> Bahan Mendesak</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-red-500" /><b>{counts.expired}</b> Bahan Kedaluwarsa</li>
            </ul>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-leaf-light px-3 py-2.5 text-[10px] text-leaf-dark">
            <ShieldCheck size={13} className="flex-none" />
            <span>Kulkasmu berada di status <b>{usable >= 85 ? "Sangat Bagus!" : usable >= 60 ? "Cukup Baik" : "Perlu Dibenahi"}</b></span>
          </div>
        </section>
      </div>

      {open && <AddModal onClose={() => setOpen(false)} onAdd={(i) => { add(i); setOpen(false); }} />}
    </div>
  );
}

function AddModal({ onClose, onAdd }: { onClose: () => void; onAdd: (i: StockItem) => void }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [loc, setLoc] = useState(locations[0]);
  const [days, setDays] = useState("5");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const d = parseInt(days, 10);
    if (!name.trim() || !qty.trim() || Number.isNaN(d)) {
      setError("Lengkapi nama, jumlah, dan sisa hari kedaluwarsa.");
      return;
    }
    const status: StockStatus = d < 0 ? "expired" : d <= 2 ? "soon" : "fresh";
    const remaining = d < 0 ? "Telah lewat" : d === 0 ? "Habis Hari Ini!" : d === 1 ? "Besok" : `${d} Hari lagi`;
    onAdd({
      id: `${name.trim().toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      name: name.trim(),
      qty: qty.trim(),
      location: loc,
      status,
      remaining,
      exp: d < 0 ? "Tidak disarankan dikonsumsi" : `Sisa ${d} hari`,
      emoji: status === "expired" ? "⚠️" : "🥗",
      priority: status === "soon",
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold">Tambah Bahan</h2>
          <button type="button" onClick={onClose} aria-label="Tutup" className="text-muted hover:text-ink"><X size={18} /></button>
        </div>
        <div className="mt-4 space-y-3 text-xs">
          <label className="block">
            <span className="mb-1 block font-semibold">Nama bahan</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="mis. Kol Putih" className="w-full rounded-xl border border-cream-dark px-3 py-2.5 outline-none focus:border-leaf" />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">Jumlah</span>
            <input value={qty} onChange={(e) => setQty(e.target.value)} placeholder="mis. 2 buah / 300 gram" className="w-full rounded-xl border border-cream-dark px-3 py-2.5 outline-none focus:border-leaf" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block font-semibold">Lokasi</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)} className="w-full rounded-xl border border-cream-dark bg-white px-3 py-2.5 outline-none focus:border-leaf">
                {locations.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-semibold">Sisa hari</span>
              <input type="number" value={days} onChange={(e) => setDays(e.target.value)} className="w-full rounded-xl border border-cream-dark px-3 py-2.5 outline-none focus:border-leaf" />
            </label>
          </div>
          {error && <p className="text-[11px] text-red-600">{error}</p>}
        </div>
        <button type="submit" className="mt-5 w-full rounded-full bg-brand py-3 text-xs font-semibold text-white hover:bg-brand-hover">Simpan Bahan</button>
      </form>
    </div>
  );
}
