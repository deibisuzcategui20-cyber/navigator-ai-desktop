import "./ClassificationPill.css";

export type Classification = "recomendado" | "revisar" | "evitar";

const LABELS: Record<Classification, string> = {
  recomendado: "Recomendado",
  revisar: "Para revisar",
  evitar: "Evitar",
};

export function ClassificationPill({ value }: { value: Classification }) {
  return <span className={`pill pill-${value}`}>{LABELS[value]}</span>;
}
