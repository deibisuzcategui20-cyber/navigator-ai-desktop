import type { ResultProduct } from "../api/research";
import type { Classification } from "../components/ClassificationPill/ClassificationPill";
import type { ProductDetailData } from "../components/ProductDetail/ProductDetail";
import { reasonsFor } from "./reasonChips";

// El motor (core/product_model/sections.py::FilterResult) usa vocabulario
// de ingeniería — esta es la única traducción a lenguaje de negocio, en
// un solo lugar, para no repetirla por pantalla.
const CLASSIFICATION_MAP: Record<string, Classification> = {
  aprobado: "recomendado",
  pendiente_revision: "revisar",
  descartado: "evitar",
};

export function mapClassification(raw: string): Classification {
  return CLASSIFICATION_MAP[raw] ?? "revisar";
}

function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

// Frase corta derivada de datos reales (clasificación + razones ya
// calculadas) — no es texto libre inventado, es una plantilla sobre el
// resultado real del motor.
function verdictFor(classification: Classification, reasons: { tone: string; label: string }[]): string {
  const good = reasons.filter((r) => r.tone === "good").map((r) => r.label.toLowerCase());

  if (classification === "recomendado") {
    return good.length > 0
      ? `Buen candidato: ${good.join(", ")}.`
      : "Navigator AI lo recomienda según el análisis completo.";
  }
  if (classification === "evitar") {
    return "Navigator AI no lo recomienda por ahora — el análisis general no es favorable.";
  }
  return "Vale la pena revisarlo con más detalle antes de decidir.";
}

// Único lugar que traduce un resultado real del motor (GET
// /api/research/results) a lo que ya consumen OpportunityCard y
// ProductDetail. Todo sale de datos reales: score, classification,
// breakdown, proveedor, precio y URL — nada inventado.
export function mapResultProduct(product: ResultProduct): ProductDetailData {
  const classification = mapClassification(product.classification);
  const reasons = reasonsFor(product);

  return {
    ranking: product.ranking,
    name: product.product_name,
    priceLabel: formatPrice(product.selling_price),
    score: product.score,
    classification,
    reasons,
    supplier: product.supplier ?? "Proveedor sin especificar",
    verdict: verdictFor(classification, reasons),
    zendropUrl: product.product_url,
  };
}
