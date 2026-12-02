import type { CSSProperties } from "react";
import "./ScoreRing.css";

interface ScoreRingProps {
  score: number;
  size?: "sm" | "lg" | "xl";
}

export function ScoreRing({ score, size = "sm" }: ScoreRingProps) {
  const className = size === "sm" ? "score-ring" : `score-ring score-ring-${size}`;
  const style = { "--pct": score } as CSSProperties;
  return (
    <div className={className} style={style}>
      <span>{Math.round(score)}</span>
    </div>
  );
}
