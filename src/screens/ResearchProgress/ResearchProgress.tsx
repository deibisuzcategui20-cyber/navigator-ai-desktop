import { Button } from "../../components/Button/Button";
import { Sparkle } from "../../design-system/icons";
import type { ResearchStatusResponse } from "../../api/research";
import "./ResearchProgress.css";

interface ResearchProgressProps {
  snapshot: ResearchStatusResponse | null;
  connectionError: string | null;
  onCancel: () => void;
  onDismiss: () => void;
}

export function ResearchProgress({ snapshot, connectionError, onCancel, onDismiss }: ResearchProgressProps) {
  if (connectionError) {
    return (
      <ErrorCard
        title="No pude conectar con el motor"
        detail={connectionError}
        onDismiss={onDismiss}
      />
    );
  }

  if (snapshot?.status === "failed") {
    return (
      <ErrorCard
        title="La investigación falló"
        detail={snapshot.error ?? "Ocurrió un error inesperado."}
        onDismiss={onDismiss}
      />
    );
  }

  const latestLog = snapshot?.logs?.[snapshot.logs.length - 1] ?? "Iniciando…";

  return (
    <div className="research-screen">
      <div className="research-card">
        <div className="research-orb">
          <Sparkle size={22} />
        </div>
        <div>
          <p className="research-title">Estoy investigando el catálogo de Zendrop</p>
          <p className="research-sub">
            Reviso demanda, competencia, margen y riesgo de cada producto para encontrar tu
            próximo producto ganador.
          </p>
        </div>

        {/* Sin barra con porcentaje: Orchestrator.run() no expone progreso
            incremental real, así que en vez de inventar un número se
            muestra una animación indeterminada + el último mensaje real. */}
        <div className="research-track">
          <div className="research-fill-indeterminate" />
        </div>
        <p className="research-footnote">{latestLog}</p>

        <Button variant="ghost" onClick={onCancel}>
          Cancelar investigación
        </Button>
      </div>
    </div>
  );
}

function ErrorCard({ title, detail, onDismiss }: { title: string; detail: string; onDismiss: () => void }) {
  return (
    <div className="research-screen">
      <div className="research-card">
        <div className="research-orb research-orb-error">
          <Sparkle size={22} />
        </div>
        <div>
          <p className="research-title">{title}</p>
          <p className="research-sub">{detail}</p>
        </div>
        <Button variant="ghost" onClick={onDismiss}>
          Volver
        </Button>
      </div>
    </div>
  );
}
