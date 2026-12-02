import type { ReactNode } from "react";
import "./AiPanel.css";

interface AiPanelProps {
  children: ReactNode;
}

export function AiPanel({ children }: AiPanelProps) {
  return (
    <aside className="ai-panel">
      <div className="ai-panel-head">
        <span className="ai-badge">
          <span className="ai-dot" />
          Navigator AI
        </span>
      </div>
      <div className="ai-panel-scroll">{children}</div>
    </aside>
  );
}

interface AiBlockProps {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}

export function AiBlock({ label, icon, children }: AiBlockProps) {
  return (
    <div className="ai-block">
      <span className="ai-block-label">
        {icon}
        {label}
      </span>
      <p>{children}</p>
    </div>
  );
}
