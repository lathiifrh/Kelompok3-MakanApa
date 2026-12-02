"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, BookOpen, Package } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "/stok", label: "Stok Bahan", icon: Package },
  { href: "/resep", label: "Rekomendasi Resep", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-4 hidden h-[calc(100vh-2rem)] w-56 flex-none flex-col rounded-3xl bg-white p-5 shadow-card lg:flex">
      <Logo size={30} href="/stok" />
      <nav className="mt-8 space-y-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                active ? "bg-leaf text-white shadow-soft" : "text-ink hover:bg-cream"
              }`}
            >
              <Icon size={14} /> {label}
            </Link>
          );
        })}
      </nav>
      <Link href="/" className="mt-auto flex items-center gap-2 px-2 text-xs font-medium text-ink hover:text-leaf">
        <ArrowLeft size={13} /> Kembali ke Beranda
      </Link>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-none items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
              active ? "bg-leaf text-white" : "bg-white text-ink"
            }`}
          >
            <Icon size={13} /> {label}
          </Link>
        );
      })}
      <Link href="/" className="flex flex-none items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink">
        <ArrowLeft size={13} /> Beranda
      </Link>
    </nav>
  );
}
