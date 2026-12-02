import { useCallback, useRef, useState } from "react";
import {
  cancelResearch,
  getResults,
  getStatus,
  startResearch,
  type ResearchStatusResponse,
  type ResultProduct,
} from "../api/research";

const POLL_INTERVAL_MS = 2000;

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "No se pudo conectar con el backend.";
}

// Administra el ciclo completo de una investigación real: arranca,
// sondea /status hasta un estado terminal, y trae /results cuando
// termina bien. No inventa progreso que el motor no expone — mientras
// status es "running", found/processed/omitted/exported quedan reales
// (en 0 hasta que termina, ver limitación documentada del puente).
export function useResearch() {
  const [snapshot, setSnapshot] = useState<ResearchStatusResponse | null>(null);
  const [results, setResults] = useState<ResultProduct[] | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const pollTimer = useRef<number | null>(null);

  const stopPolling = useCallback(() => {
    if (pollTimer.current !== null) {
      window.clearTimeout(pollTimer.current);
      pollTimer.current = null;
    }
  }, []);

  const poll = useCallback(async () => {
    try {
      const current = await getStatus();
      setSnapshot(current);

      if (current.status === "running") {
        pollTimer.current = window.setTimeout(poll, POLL_INTERVAL_MS);
        return;
      }
      if (current.status === "completed") {
        const { products } = await getResults();
        setResults(products);
      }
    } catch (err) {
      setConnectionError(errorMessage(err));
    }
  }, []);

  const start = useCallback(async () => {
    setResults(null);
    setConnectionError(null);
    try {
      const initial = await startResearch();
      setSnapshot(initial);
      poll();
    } catch (err) {
      setConnectionError(errorMessage(err));
    }
  }, [poll]);

  const cancel = useCallback(() => {
    stopPolling();
    cancelResearch().catch(() => {
      /* si el backend ya no responde, la UI local igual se cierra */
    });
  }, [stopPolling]);

  const dismiss = useCallback(() => {
    stopPolling();
    setSnapshot(null);
    setConnectionError(null);
  }, [stopPolling]);

  return { snapshot, results, connectionError, start, cancel, dismiss };
}
