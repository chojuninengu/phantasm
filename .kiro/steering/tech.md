# Technical Steering: PHANTASM

## Core Stack
- **Frontend App**: Next.js 15 (App Router), React 19, TypeScript strict mode, Tailwind CSS v4, Lucide Icons.
- **3D Graph Canvas**: Three.js / WebGL, Force-directed 3D graph layout with dynamic physics.
- **Backend / Analysis Core**: Node.js v24 / TypeScript, AST Parser (Tree-sitter / TypeScript Compiler API).
- **Graph Storage & Knowledge Engine**: In-memory Graph Engine + Neo4j / Memgraph Cypher query compatibility.
- **Agent Orchestration**: Kiro Model Context Protocol (MCP) tool bindings with multi-agent coordination.
- **Deployment**: $0 Free-Tier compatible (Vercel for Web, Render for API, or single-container Docker Compose).

## Code Standards
- TypeScript: Strict typing enabled, zero `any` types in core domain contracts.
- Error Handling: Typed domain errors with structured recovery paths.
- Styling: Obsidian dark mode, glassmorphism, responsive high-DPI canvas.
