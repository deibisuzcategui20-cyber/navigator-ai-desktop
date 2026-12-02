import type { ReactNode } from "react";
import "./FilterChip.css";

interface FilterChipProps {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export function FilterChip({ active = false, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      className={active ? "filter-chip filter-chip-active" : "filter-chip"}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
