"""ResearchRunner: administra una investigación del motor v1.0 a la vez.

Único módulo del puente que conoce el motor de dropship-research-system —
arma exactamente las mismas piezas que arma su propio main.py (mismo
Orchestrator, mismos agentes, mismo ScoringConfig/pesos), sin reescribir
ni un módulo del pipeline. Guarda el estado en memoria (uso mono-usuario:
una investigación a la vez, sin sistema de IDs de corrida) para que las
rutas de FastAPI lo puedan consultar sin bloquear al llamar.
"""

from __future__ import annotations

import asyncio
import logging
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal, Optional

# dropship-research-system no es un paquete instalado — es un proyecto
# hermano en disco (ver docs/design del Desktop). Se agrega a sys.path para
# importar su motor tal cual está, sin copiarlo ni moverlo.
_ENGINE_ROOT = Path(__file__).resolve().parents[2] / "dropship-research-system"
if str(_ENGINE_ROOT) not in sys.path:
    sys.path.insert(0, str(_ENGINE_ROOT))

from ai.analyzer.analyzer_agent import AnalyzerAgent  # noqa: E402
from ai.analyzer.heuristic_analyzer import HeuristicAnalyzer  # noqa: E402
from ai.ranking.product_ranker import ProductRanker  # noqa: E402
from ai.scoring.scoring_engine import ScoringEngine  # noqa: E402
from browser.browser_manager import BrowserManager  # noqa: E402
from config.browser_config import BrowserConfig  # noqa: E402
from config.scoring_config import ScoringConfig  # noqa: E402
from connectors.zendrop.config import ZendropConfig  # noqa: E402
from connectors.zendrop.connector import ZendropConnector  # noqa: E402
from core.orchestrator import Orchestrator, PlatformRun  # noqa: E402
from modules.exporter.product_exporter import ProductExporter  # noqa: E402
from storage.product_store import ProductStore  # noqa: E402

Status = Literal["idle", "running", "completed", "failed", "cancelled"]

# Nombre del logger real de ZendropConnector (utils.logger.get_logger(__name__)
# en connector.py) — se engancha un handler puntual acá para que mensajes
# como la pausa de verificación humana lleguen a /status en vivo, sin tocar
# el conector ni agregarle ningún parámetro de callback nuevo.
_CONNECTOR_LOGGER_NAME = "connectors.zendrop.connector"


class _LiveLogHandler(logging.Handler):
    """Vuelca cada mensaje INFO del conector a una lista compartida en vivo.

    Sin Formatter propio a propósito: el default de logging.Handler.format()
    es simplemente "%(message)s", así el texto que llega a /status es
    idéntico al que ya escribe logger.info(...) en connector.py.
    """

    def __init__(self, sink: list[str]) -> None:
        super().__init__(level=logging.INFO)
        self._sink = sink

    def emit(self, record: logging.LogRecord) -> None:
        self._sink.append(self.format(record))


class ResearchRunner:
    """Corre una investigación real contra Zendrop y guarda su estado.

    No expone nada de Playwright/Orchestrator hacia afuera — solo
    snapshot() (para /status) y results() (para /results), ambos dict/list
    ya serializables a JSON.
    """

    def __init__(self) -> None:
        self._status: Status = "idle"
        self._task: Optional[asyncio.Task] = None
        self._found = 0
        self._processed = 0
        self._omitted = 0
        self._exported = 0
        self._logs: list[str] = []
        self._error: Optional[str] = None
        self._results: list[dict] = []
        self._started_at: Optional[str] = None
        self._finished_at: Optional[str] = None

    @property
    def status(self) -> Status:
        return self._status

    def snapshot(self) -> dict:
        return {
            "status": self._status,
            "found": self._found,
            "processed": self._processed,
            "omitted": self._omitted,
            "exported": self._exported,
            "logs": list(self._logs),
            "error": self._error,
            "started_at": self._started_at,
            "finished_at": self._finished_at,
        }

    def results(self) -> list[dict]:
        return self._results

    def start(self) -> None:
        if self._status == "running":
            raise RuntimeError("Ya hay una investigación en curso.")
        self._status = "running"
        self._found = self._processed = self._omitted = self._exported = 0
        self._logs = []
        self._error = None
        self._results = []
        self._started_at = datetime.now(timezone.utc).isoformat()
        self._finished_at = None
        self._task = asyncio.create_task(self._run())

    def cancel(self) -> None:
        if self._status == "running" and self._task is not None:
            self._task.cancel()

    def _log(self, message: str) -> None:
        self._logs.append(message)

    async def _run(self) -> None:
        connector_logger = logging.getLogger(_CONNECTOR_LOGGER_NAME)
        live_handler = _LiveLogHandler(self._logs)
        connector_logger.addHandler(live_handler)
        try:
            self._log("Conectando con Zendrop…")
            browser_config = BrowserConfig()
            zendrop_config = ZendropConfig()
            zendrop_connector = ZendropConnector(zendrop_config)
            analyzer_agent = AnalyzerAgent(HeuristicAnalyzer())
            scoring_engine = ScoringEngine(ScoringConfig())
            ranker = ProductRanker()
            exporter = ProductExporter()
            platform_run = PlatformRun(
                connector=zendrop_connector, platform_config=zendrop_config, filters={}
            )

            self._log("Investigando el catálogo de Zendrop…")
            async with BrowserManager(browser_config) as browser_manager:
                with ProductStore() as store:
                    orchestrator = Orchestrator(
                        analyzer_agent, scoring_engine, ranker, exporter, browser_manager, store
                    )
                    products = await orchestrator.run([platform_run])

            self._found = len(products)
            self._processed = sum(1 for p in products if p.extraction is not None)
            self._omitted = self._found - self._processed

            ranked = ranker.rank(products)
            self._results = exporter.to_rows(ranked)
            self._exported = len(self._results)

            self._log(f"Investigación terminada: {self._exported} oportunidades exportadas.")
            self._status = "completed"
        except asyncio.CancelledError:
            self._status = "cancelled"
            self._log("Investigación cancelada.")
            raise
        except Exception as exc:  # motivo real de fallo, queda visible en /status
            self._status = "failed"
            self._error = str(exc)
            self._log(f"Investigación fallida: {exc}")
        finally:
            connector_logger.removeHandler(live_handler)
            self._finished_at = datetime.now(timezone.utc).isoformat()


runner = ResearchRunner()
