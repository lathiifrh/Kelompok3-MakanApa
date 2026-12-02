import { Suspense } from "react";
import type { Metadata } from "next";
import { RecipeListClient } from "./RecipeListClient";

export const metadata: Metadata = { title: "Rekomendasi Resep — MakanApa?" };

export default function ResepPage() {
  return (
    <Suspense fallback={null}>
      <RecipeListClient />
    </Suspense>
  );
}
