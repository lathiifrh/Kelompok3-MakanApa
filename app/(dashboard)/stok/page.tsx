import type { Metadata } from "next";
import { StockClient } from "./StockClient";

export const metadata: Metadata = { title: "Stok Bahan — MakanApa?" };

export default function StokPage() {
  return <StockClient />;
}
