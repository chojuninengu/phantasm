# Project Structure Steering: PHANTASM

```
hackathons/02-kiroween-2026/
├── .kiro/
│   ├── steering/                  # Project conventions & rules
│   │   ├── product.md
│   │   ├── tech.md
│   │   └── structure.md
│   ├── hooks/                     # Event-driven agent lifecycle hooks
│   │   ├── pre_ast_guard.json
│   │   ├── post_graph_sync.json
│   │   └── spec_verification_gate.json
│   └── specs/                     # Spec-driven feature workflows
│       └── zombie_resurrection/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
├── docs/
│   ├── adr/                       # Numbered Architecture Decision Records
│   │   ├── 0001-symbolic-ast-and-git-dag-knowledge-graph.md
│   │   ├── 0002-multi-agent-seance-swarm-orchestration.md
│   │   ├── 0003-kiro-spec-driven-wave-execution.md
│   │   └── 0004-spatial-3d-webgl-visualization.md
│   ├── knowledge-graph/           # Graph schemas, Cypher queries, ontology
│   │   ├── ontology-schema.json
│   │   ├── cypher-queries.md
│   │   └── graph-visual.mmd
│   └── pitch/                     # Hackathon presentation & video demo kit
│       ├── obs-script.md
│       ├── presentation-deck.md
│       └── devpost-submission.md
├── apps/
│   ├── web/                       # Vite + React 18 + Three.js 3D Web UI
│   └── api/                       # Express stub: graph analysis + SSE agent stream
├── docker-compose.yml             # Single command full-stack runner
└── README.md
```
