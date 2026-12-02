"""Punto de entrada del puente FastAPI de Navigator AI Desktop.

Única responsabilidad de este archivo (y de todo backend/): traducir entre
la interfaz de escritorio y el motor de Navigator AI v1.0
(dropship-research-system), sin reescribir ni un módulo de ese motor.
Nada de lógica de negocio vive acá — eso ya existe en Orchestrator; este
archivo solo arma la app FastAPI y monta el router de investigación.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.research import router as research_router

app = FastAPI(title="Navigator AI Desktop — puente")

# El frontend corre en un origen distinto (Vite en dev, tauri:// en
# producción) — sin esto el navegador bloquea las llamadas por CORS.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:1420",
        "tauri://localhost",
        "http://tauri.localhost",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(research_router)


@app.get("/health")
async def health() -> dict:
    """Confirma que el puente está arriba, sin tocar el motor."""
    return {"status": "ok"}
