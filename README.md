# 👻 PHANTASM: Phantom Architecture Neural Topology & Autonomous Synthesis Mesh

> **Kiroween 2026 Submission** | Category: **Frankenstein** (Cross-eligible: Costume Contest & Best Startup)  
> **Architect**: Ju-Nine  
> **Status**: Production Ready &bull; Spec-Driven by Kiro  
> **Demo Video**: [Watch 2-Minute Walkthrough on YouTube](https://youtu.be/IodhloC_quk)  

---

## 🔮 Overview

Modern enterprise software systems suffer from **"Haunted Codebase Syndrome"**: as key architects and senior developers leave, codebases accumulate architectural rot, undocumented workarounds, and orphaned modules. Developers fear modifying legacy code because tribal knowledge has vanished.

**PHANTASM** solves this by reconstructing any code repository into an ontological, multi-dimensional **Architectural Knowledge Graph**. An autonomous **Multi-Agent Seance Swarm** navigates the graph, detects architectural decay, tests hypotheses, and executes surgical refactoring pull requests guided by Kiro Specs.

```
                      ┌──────────────────────────────────────────────┐
                      │              PHANTASM 3D CANVAS              │
                      │  (Three.js 3D Constellation + Terminal HUD)  │
                      └──────────────────────▲───────────────────────┘
                                             │
                      ┌──────────────────────▼───────────────────────┐
                      │            FORENSIC KNOWLEDGE GRAPH          │
                      │   • Abstract Syntax Tree (AST) Interfaces    │
                      │   • Git DAG Commit Churn & Ghost Authors     │
                      │   • Numbered ADR Intent Artifacts            │
                      └──────────────┬───────────────┬───────────────┘
                                     │               │
        ┌────────────────────────────▼──┐         ┌──▼────────────────────────────┐
        │   MULTI-AGENT SEANCE SWARM    │         │       KIRO ENGINE CORE        │
        │   • The Historian (Git DAG)   │   MCP   │   • .kiro/specs/ (Multi-Wave) │
        │   • The Cryptographer (AST)   │◄───────►│   • .kiro/steering/ (Rules)   │
        │   • The Mortician (Dead Code) │         │   • .kiro/hooks/ (AST Guards) │
        │   • The Suture Engine (PRs)   │         └───────────────────────────────┘
        └───────────────────────────────┘
```

---

## ⚡ Key Features

1. **Deterministic Forensic Knowledge Graph**: Unifies Abstract Syntax Tree (AST) symbol extraction with Git commit DAG history to surface zombie code, ghost authors, and high-churn modules.
2. **Multi-Agent Seance Swarm**: Specialized agents (Historian, Cryptographer, Mortician, and Suture Engine) with strict separation of concerns over Model Context Protocol (MCP).
3. **Kiro Spec-Driven Multi-Wave Execution**: Features and refactoring workflows documented in `.kiro/specs/` and executed in dependency waves.
4. **Obsidian 3D Spatial Canvas**: Real-time WebGL interactive constellation where code health, churn, and zombie clusters are visually intuitive. Hover for instant node details, drag to orbit.
5. **Zero Cloud Infrastructure Cost**: Engineered to run locally or deploy for $0 on Vercel, Render, or Docker Compose.

---

## 📂 Repository Anatomy

```
.
├── .kiro/
│   ├── steering/                  # Project conventions and architecture boundaries
│   │   ├── product.md
│   │   ├── tech.md
│   │   └── structure.md
│   ├── hooks/                     # Pre-AST mutation and spec verification hooks
│   │   ├── pre_ast_guard.json
│   │   ├── post_graph_sync.json
│   │   └── spec_verification_gate.json
│   └── specs/                     # Spec-driven feature workflows
│       └── zombie_resurrection/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
├── docs/
│   ├── adr/                       # Numbered Architecture Decision Records (ADRs)
│   │   ├── README.md              # ADR index table
│   │   ├── 0001-symbolic-ast-and-git-dag-knowledge-graph.md
│   │   ├── 0002-multi-agent-seance-swarm-orchestration.md
│   │   ├── 0003-kiro-spec-driven-wave-execution.md
│   │   └── 0004-spatial-3d-webgl-visualization.md
│   ├── knowledge-graph/           # Graph ontology, schema, and Cypher queries
│   │   ├── ontology-schema.json
│   │   ├── cypher-queries.md
│   │   └── graph-visual.mmd
│   └── pitch/                     # Pitch kit, video script, and Devpost copy
│       ├── obs-script.md
│       ├── presentation-deck.md
│       └── devpost-submission.md
├── apps/
│   ├── web/                       # Vite + React 18 + Three.js 3D Web UI
│   └── api/                       # Forensic Graph Analysis Engine (Node.js stub)
├── docker-compose.yml             # Local multi-service runner
└── README.md
```

---

## 🚀 Quickstart & Local Execution

### Prerequisites
- Node.js 20+
- npm 10+

### 1. Run Web UI Locally
```bash
cd apps/web
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Run API Stub Locally
```bash
cd apps/api
npm install
npm run dev
```
API listens on [http://localhost:4000](http://localhost:4000).

### 3. Run Full Stack with Docker Compose
```bash
docker-compose up --build
```
Both services will be available at their respective ports above.

### 4. Build Web for Production ($0 Free Deployment on Vercel)
```bash
cd apps/web
npm run build
```
The output directory `dist/` is statically optimized and can be deployed directly to Vercel, Netlify, or GitHub Pages.

---

## 🌐 Live Demo Graph Overview

The interactive canvas ships with **10 pre-loaded architectural nodes** spanning all health states:

| Node | Type | Health | Status |
|------|------|--------|--------|
| APIGateway.ts | core | 97% | ✅ Healthy |
| AuthGateway.ts | core | 94% | ✅ Healthy |
| NotificationHub.ts | core | 96% | ✅ Healthy |
| UserService.ts | service | 88% | ✅ Healthy |
| InventoryWorker.ts | service | 91% | ✅ Healthy |
| BillingEngine.ts | service | 79% | ⚠️ Decaying |
| TelemetrySink.ts | adapter | 85% | ✅ Healthy |
| ConfigLoader.js | legacy | 42% | ⚠️ Ghost Author |
| OldPaymentProcessor.js | zombie | 22% | 💀 Zombie |
| XMLPayloadParser.js | zombie | 15% | 💀 Zombie |

---

## 📜 Architecture Decision Records (ADRs)

All core engineering trade-offs follow standard ADR discipline:
- [ADR-0001: Hybrid Symbolic AST and Git DAG Knowledge Graph](docs/adr/0001-symbolic-ast-and-git-dag-knowledge-graph.md)
- [ADR-0002: Multi-Agent Seance Swarm with Role Specialization](docs/adr/0002-multi-agent-seance-swarm-orchestration.md)
- [ADR-0003: Kiro Spec-Driven Multi-Wave Task Execution](docs/adr/0003-kiro-spec-driven-wave-execution.md)
- [ADR-0004: Spatial 3D WebGL Visualization for Code Topology](docs/adr/0004-spatial-3d-webgl-visualization.md)

---

## 📄 License
MIT &copy; 2026 Ju-Nine. Open source and built for Kiroween 2026.
