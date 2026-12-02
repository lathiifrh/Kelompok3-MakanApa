import Link from "next/link";
import { ChefHat } from "lucide-react";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-leaf-light to-leaf-soft text-brand shadow-soft"
      style={{ width: size, height: size }}
    >
      <ChefHat size={size * 0.58} strokeWidth={2.4} />
    </span>
  );
}

export function Logo({ size = 32, href = "/" }: { size?: number; href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2">
      <LogoMark size={size} />
      <span className="font-heading font-bold leading-none" style={{ fontSize: size * 0.62 }}>
        <span className="text-brand">Makan</span>
        <span className="text-leaf">Apa?</span>
      </span>
    </Link>
  );
}
