import { useState } from "react";
import { Button } from "../../components/Button/Button";
import { FormField } from "../../components/FormField/FormField";
import type { ThemePreference } from "../../stores/theme";
import "./Settings.css";

interface SettingsProps {
  theme: ThemePreference;
  onThemeChange: (theme: ThemePreference) => void;
}

type Tab = "account" | "how-it-thinks" | "appearance";

const TABS: { key: Tab; label: string }[] = [
  { key: "account", label: "Cuenta" },
  { key: "how-it-thinks", label: "Cómo piensa la IA" },
  { key: "appearance", label: "Apariencia" },
];

export function Settings({ theme, onThemeChange }: SettingsProps) {
  const [tab, setTab] = useState<Tab>("account");

  return (
    <div className="settings-screen">
      <h1 className="settings-title">Ajustes</h1>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={tab === t.key ? "tab tab-active" : "tab"}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "account" && <AccountTab />}
      {tab === "how-it-thinks" && <HowItThinksTab />}
      {tab === "appearance" && <AppearanceTab theme={theme} onThemeChange={onThemeChange} />}
    </div>
  );
}

function AccountTab() {
  return (
    <div className="panel">
      <div className="settings-row">
        <div>
          <p className="panel-title">Zendrop</p>
          <p className="muted tn">Todavía no conectaste tu cuenta</p>
        </div>
        <span className="status-badge">No conectado</span>
      </div>

      <FormField label="Email de Zendrop" type="email" placeholder="name@example.com" disabled />
      <FormField label="Contraseña" type="password" placeholder="••••••••••••" disabled />

      <Button variant="primary" disabled>
        Conectar
      </Button>
      <p className="fineprint">
        Se va a guardar en el llavero de tu sistema operativo apenas el motor de Navigator AI esté
        conectado — nunca en texto plano.
      </p>
    </div>
  );
}

const PRIORITIES = [
  { n: 1, title: "Rentabilidad", desc: "lo que más te va a importar a fin de mes" },
  { n: 2, title: "Demanda", desc: "que la gente lo esté buscando ahora" },
  { n: 3, title: "Competencia", desc: "cuánta oferta similar ya existe" },
  { n: 4, title: "Riesgo", desc: "señales de reseñas o tendencia negativa" },
];

function HowItThinksTab() {
  return (
    <div className="panel">
      <p className="panel-title">Qué prioriza Navigator AI</p>
      {PRIORITIES.map((p) => (
        <div className="priority-row" key={p.n}>
          <span className="priority-num">{p.n}</span>
          <span>
            <b>{p.title}</b> — {p.desc}
          </span>
        </div>
      ))}
      <p className="fineprint">Este orden es el mismo para todas las investigaciones.</p>
    </div>
  );
}

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "Sistema" },
  { value: "dark", label: "Oscuro" },
  { value: "light", label: "Claro" },
];

function AppearanceTab({ theme, onThemeChange }: SettingsProps) {
  return (
    <div className="panel">
      <p className="panel-title">Tema</p>
      <div className="theme-options">
        {THEME_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={theme === option.value ? "theme-option theme-option-active" : "theme-option"}
            onClick={() => onThemeChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
