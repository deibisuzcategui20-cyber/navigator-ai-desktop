import { useCallback, useEffect, useState } from "react";
import { applyTheme, getStoredTheme, type ThemePreference } from "../stores/theme";

export function useTheme() {
  const [theme, setThemeState] = useState<ThemePreference>(getStoredTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next: ThemePreference) => setThemeState(next), []);

  return { theme, setTheme };
}
