# Navigator AI Desktop

A desktop workspace for running product research and reviewing scored sourcing opportunities.

## Project status

Navigator AI Desktop is an early-stage application (version 0.1.0). This repository contains the Tauri desktop shell, React interface, and a local FastAPI bridge. The research engine is maintained separately and is not included here.

## Current capabilities

- Start, monitor, and cancel one product research run at a time.
- Review ranked product opportunities with scores, classifications, supplier details, prices, margins, and product links returned by the engine.
- Connect the desktop interface to a local FastAPI service.
- Use the current Zendrop connector through the separate research engine.

## Architecture

- **Desktop shell:** Tauri 2 and Rust
- **Frontend:** React 19, TypeScript, and Vite
- **Local API:** FastAPI and Uvicorn
- **Research engine:** a separate `dropship-research-system` checkout

The backend expects `dropship-research-system` to be a sibling directory beside `navigator-ai-desktop`. It imports the engine directly from that local checkout. The engine's source and dependencies are not part of this repository; obtain and configure them separately before starting the backend.

## Requirements

- Node.js and npm compatible with the Vite version in `package.json`
- Rust and the platform prerequisites for Tauri 2
- Python 3.10 or newer
- A compatible sibling `dropship-research-system` checkout and its documented dependencies
- Any Zendrop access or configuration required by that engine

## Development setup

Start the local API in one terminal:

```sh
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

Install the frontend dependencies and launch the desktop app in another terminal from the repository root:

```sh
npm install
npm run tauri dev
```

The API process is started separately; the Tauri configuration currently starts the Vite frontend but does not launch the Python backend automatically. `npm run build` builds the frontend assets.

## Local API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | Check whether the API bridge is responding |
| `POST` | `/api/research/start` | Start a research run |
| `GET` | `/api/research/status` | Read the current run status and progress |
| `GET` | `/api/research/results` | Retrieve results after the run finishes |
| `POST` | `/api/research/cancel` | Cancel the active run |

The bridge keeps run status and results in process memory and supports one run at a time.

## Configuration and privacy

The documented Uvicorn command binds the API to `127.0.0.1`. The research engine connects to the configured supplier service; review that engine's own setup and data-handling instructions before use. Do not commit account credentials, API keys, or local environment files.

## License

No license has been selected for this project yet. Until a license is added, the source is visible but no permission to reuse or redistribute it is granted.

