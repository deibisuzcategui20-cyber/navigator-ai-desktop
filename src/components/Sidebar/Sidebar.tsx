import type { ReactNode } from "react";
import { NavItem } from "../NavItem/NavItem";
import { Clock, Gear, Home, List, Sparkle } from "../../design-system/icons";
import "./Sidebar.css";

export type NavKey = "home" | "opportunities" | "history" | "settings";

interface SidebarProps {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
}

const NAV_ITEMS: { key: NavKey; label: string; icon: ReactNode }[] = [
  { key: "home", label: "Inicio", icon: <Home size={16} /> },
  { key: "opportunities", label: "Oportunidades", icon: <List size={16} /> },
  { key: "history", label: "Historial", icon: <Clock size={16} /> },
  { key: "settings", label: "Ajustes", icon: <Gear size={16} /> },
];

export function Sidebar({ active, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Sparkle size={16} />
        <span>Navigator</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.key}
            icon={item.icon}
            label={item.label}
            active={active === item.key}
            onClick={() => onNavigate(item.key)}
          />
        ))}
      </nav>

      <div className="sidebar-account">Zendrop no conectado</div>
    </aside>
  );
}
