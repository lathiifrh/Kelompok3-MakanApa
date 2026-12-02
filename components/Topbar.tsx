"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search, User } from "lucide-react";

export function Topbar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/resep?q=${encodeURIComponent(term)}` : "/resep");
  }

  return (
    <div className="flex items-center gap-4">
      <div className="hidden text-xs font-semibold md:block">MakanApa? Kitchen Hub</div>
      <form onSubmit={onSubmit} className="relative max-w-xl flex-1">
        <Search size={14} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari bahan, resep, tips..."
          className="w-full rounded-full border border-cream-dark bg-white py-2.5 pl-10 pr-4 text-xs outline-none focus:border-leaf"
        />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <button aria-label="Notifikasi" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink shadow-soft">
          <Bell size={14} />
        </button>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-white">
          <User size={14} />
        </span>
      </div>
    </div>
  );
}
