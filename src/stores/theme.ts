export type ThemePreference = "system" | "dark" | "light";

const STORAGE_KEY = "navigator-ai-theme";

// Oscuro es la base fija del producto (ver design-system/colors.css) hasta
// que el usuario elija otra cosa a proposito -- nunca "system" por
// defecto, para no repetir el bug real de la Fase 2 (ventana en blanco
// en un sistema con tema claro).
const DEFAULT_THEME: ThemePreference = "dark";

export function getStoredTheme(): ThemePreference {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "system" || stored === "dark" || stored === "light") {
    return stored;
  }
  return DEFAULT_THEME;
}

export function applyTheme(theme: ThemePreference): void {
  const root = document.documentElement;
  if (theme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", theme);
  }
  localStorage.setItem(STORAGE_KEY, theme);
}
