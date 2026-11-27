# PHANTASM API -  Forensic Graph Analysis Engine

The API layer for PHANTASM. Responsible for AST symbol extraction, Git DAG archaeology, centrality scoring, and streaming agent logs via Server-Sent Events.

## Stack
- **Runtime**: Node.js 20+ (ES Modules)
- **Framework**: Express 4
- **In production**: Tree-sitter (AST), simple-git (Git DAG), Kiro MCP bindings (agent orchestration)

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Service health check |
| `GET` | `/api/graph` | Returns the forensic knowledge graph |
| `POST` | `/api/graph/analyze` | Triggers AST + Git DAG analysis on a repo path |
| `POST` | `/api/seance/:nodeId` | Initiates the Seance Swarm on a node |
| `GET` | `/api/seance/:nodeId/stream` | SSE stream of live agent reasoning logs |

## Running

```bash
npm install
npm run dev      # watch mode
npm start        # production
```

API listens on `http://localhost:4000` by default. Set `PORT` env var to override.

## Agent Pipeline

```
POST /api/seance/:nodeId
        │
        ▼
  Historian Agent      ← Git DAG commit archaeology, ghost author detection
        │
        ▼
  Cryptographer Agent  ← Tree-sitter AST boundary extraction
        │
        ▼
  Mortician Agent      ← Reachability + zombie status scoring
        │
        ▼
  Suture Engine        ← Kiro Spec wave execution, PR synthesis
        │
        ▼
  GET /api/seance/:nodeId/stream  ← SSE live log output to web UI
```
