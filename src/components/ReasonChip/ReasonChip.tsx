import type { ReactNode } from "react";
import "./ReasonChip.css";

export type ReasonTone = "good" | "warn" | "bad" | "neutral";

interface ReasonChipProps {
  tone: ReasonTone;
  children: ReactNode;
}

export function ReasonChip({ tone, children }: ReasonChipProps) {
  return (
    <span className={`reason-chip rc-${tone}`}>
      <span className="rc-dot" />
      {children}
    </span>
  );
}
