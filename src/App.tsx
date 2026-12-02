import { useEffect, useState } from "react";
import { Sidebar, type NavKey } from "./components/Sidebar/Sidebar";
import type { ProductDetailData } from "./components/ProductDetail/ProductDetail";
import { Home } from "./screens/Home/Home";
import { Opportunities } from "./screens/Opportunities/Opportunities";
import { ResearchProgress } from "./screens/ResearchProgress/ResearchProgress";
import { Settings } from "./screens/Settings/Settings";
import { useTheme } from "./hooks/useTheme";
import { useResearch } from "./hooks/useResearch";
import { mapResultProduct } from "./lib/mapProduct";
import "./App.css";

function App() {
  const [activeScreen, setActiveScreen] = useState<NavKey>("home");
  const [isSearching, setIsSearching] = useState(false);
  const [opportunities, setOpportunities] = useState<ProductDetailData[]>([]);
  const { theme, setTheme } = useTheme();
  const { snapshot, results, connectionError, start, cancel, dismiss } = useResearch();

  const startSearch = async () => {
    setIsSearching(true);
    await start();
  };

  // Cuando la investigación real termina bien, transforma los resultados
  // reales al modelo que ya usan Oportunidades/ProductDetail y navega
  // automáticamente ahí — nunca con datos de ejemplo.
  useEffect(() => {
    if (snapshot?.status === "completed" && results) {
      setOpportunities(results.map(mapResultProduct));
      setIsSearching(false);
      setActiveScreen("opportunities");
    }
  }, [snapshot?.status, results]);

  const handleCancel = () => {
    cancel();
    setIsSearching(false);
  };

  const handleDismiss = () => {
    dismiss();
    setIsSearching(false);
  };

  return (
    <div className="app-shell">
      <Sidebar active={activeScreen} onNavigate={setActiveScreen} />
      <main className="app-main">
        {isSearching ? (
          <ResearchProgress
            snapshot={snapshot}
            connectionError={connectionError}
            onCancel={handleCancel}
            onDismiss={handleDismiss}
          />
        ) : (
          <>
            {activeScreen === "home" && <Home onSearch={startSearch} />}
            {activeScreen === "opportunities" && (
              <Opportunities onSearch={startSearch} opportunities={opportunities} />
            )}
            {activeScreen === "settings" && <Settings theme={theme} onThemeChange={setTheme} />}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
