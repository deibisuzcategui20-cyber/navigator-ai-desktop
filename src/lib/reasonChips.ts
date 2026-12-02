import type { ReasonTone } from "../components/ReasonChip/ReasonChip";
import type { ResultProduct } from "../api/research";

interface Reason {
  tone: ReasonTone;
  label: string;
}

// Pesos maximos reales de config/scoring_config.py — si esos pesos
// cambiaran, hay que actualizarlos acá también (ver
// docs/product-scoring-v1.0.md).
const MAX_WEIGHT = { trend: 25, saturation: 15, margin: 40, risk: 20 } as const;

function bucket(ratio: number, good: string, warn: string, bad: string): Reason {
  if (ratio >= 0.75) return { tone: "good", label: good };
  if (ratio >= 0.4) return { tone: "warn", label: warn };
  return { tone: "bad", label: bad };
}

// Traduce el breakdown YA PONDERADO que devuelve ScoringEngine (real, del
// motor v1.0) a chips de lenguaje simple. No inventa señales: cada chip
// sale de un numero real dividido por su peso máximo posible.
export function reasonsFor(product: ResultProduct): Reason[] {
  const reasons: Reason[] = [];

  if (typeof product.breakdown.trend === "number") {
    reasons.push(
      bucket(
        product.breakdown.trend / MAX_WEIGHT.trend,
        "Tendencia en alza",
        "Tendencia estable",
        "Tendencia a la baja",
      ),
    );
  }

  if (typeof product.breakdown.saturation === "number") {
    reasons.push(
      bucket(
        product.breakdown.saturation / MAX_WEIGHT.saturation,
        "Poca competencia",
        "Competencia moderada",
        "Mucha competencia",
      ),
    );
  }

  // Caso real y frecuente en Zendrop: sin supplier_price, el margen queda
  // en None (ver docs/product-scoring-v1.0.md sección 7) — se muestra
  // como tal, no como "margen aceptable" inventado.
  if (product.margin === null) {
    reasons.push({ tone: "neutral", label: "Margen sin datos" });
  } else if (typeof product.breakdown.margin === "number") {
    reasons.push(
      bucket(product.breakdown.margin / MAX_WEIGHT.margin, "Margen sólido", "Margen aceptable", "Margen ajustado"),
    );
  }

  if (typeof product.breakdown.risk === "number") {
    reasons.push(
      bucket(product.breakdown.risk / MAX_WEIGHT.risk, "Bajo riesgo", "Riesgo moderado", "Riesgo alto"),
    );
  }

  return reasons;
}
