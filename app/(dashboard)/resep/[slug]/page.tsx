import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRecipe, recipes } from "@/lib/data";
import { RecipeDetail } from "./RecipeDetail";

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  return { title: recipe ? `${recipe.title} — MakanApa?` : "Resep tidak ditemukan" };
}

export default async function DetailResepPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();
  return <RecipeDetail recipe={recipe} />;
}
