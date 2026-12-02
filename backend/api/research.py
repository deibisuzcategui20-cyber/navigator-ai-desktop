"""Rutas de investigación: start, status, results, cancel.

Único contacto entre HTTP y el motor es research_runner.runner — esta capa
no conoce nada de Orchestrator, Zendrop ni Playwright, solo llama al
runner y traduce su estado a respuestas HTTP.
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException

from research_runner import runner

router = APIRouter(prefix="/api/research", tags=["research"])


@router.post("/start")
async def start_research() -> dict:
    try:
        runner.start()
    except RuntimeError as exc:
        raise HTTPException(status_code=409, detail=str(exc)) from exc
    return runner.snapshot()


@router.get("/status")
async def get_status() -> dict:
    return runner.snapshot()


@router.get("/results")
async def get_results() -> dict:
    if runner.status not in ("completed", "failed", "cancelled"):
        raise HTTPException(status_code=409, detail="La investigación todavía no terminó.")
    return {"products": runner.results()}


@router.post("/cancel")
async def cancel_research() -> dict:
    runner.cancel()
    return runner.snapshot()
