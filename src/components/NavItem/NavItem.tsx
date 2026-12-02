import type { ReactNode } from "react";
import "./NavItem.css";

interface NavItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function NavItem({ icon, label, active = false, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      className={active ? "nav-item nav-item-active" : "nav-item"}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      <span className="nav-item-icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
