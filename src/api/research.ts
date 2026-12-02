// Cliente del puente FastAPI (backend/). Unico lugar del frontend que
// conoce la URL del backend y la forma exacta de sus respuestas JSON.
const API_BASE = "http://127.0.0.1:8000";

export type ResearchStatus = "idle" | "running" | "completed" | "failed" | "cancelled";

export interface ResearchStatusResponse {
  status: ResearchStatus;
  found: number;
  processed: number;
  omitted: number;
  exported: number;
  logs: string[];
  error: string | null;
  started_at: string | null;
  finished_at: string | null;
}

// Misma forma exacta que devuelve ProductExporter.to_rows() en v1.0 —
// ver modules/exporter/product_exporter.py. Ningun campo se inventa acá.
export interface ResultProduct {
  ranking: number;
  score: number;
  classification: string;
  breakdown: Record<string, number>;
  product_name: string;
  product_url: string;
  supplier: string | null;
  platform: string;
  supplier_price: number | null;
  selling_price: number;
  margin: number | null;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const detail = body && typeof body.detail === "string" ? body.detail : null;
    throw new Error(detail ?? `Error ${response.status} en ${path}`);
  }
  return response.json() as Promise<T>;
}

export function startResearch(): Promise<ResearchStatusResponse> {
  return request("/api/research/start", { method: "POST" });
}

export function getStatus(): Promise<ResearchStatusResponse> {
  return request("/api/research/status");
}

export function getResults(): Promise<{ products: ResultProduct[] }> {
  return request("/api/research/results");
}

export function cancelResearch(): Promise<ResearchStatusResponse> {
  return request("/api/research/cancel", { method: "POST" });
}
