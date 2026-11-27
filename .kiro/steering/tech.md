# Technical Steering: PHANTASM

## Core Stack
- **Frontend App**: Vite 5, React 18, TypeScript strict mode, Tailwind CSS v3, Lucide Icons.
- **3D Graph Canvas**: Three.js / WebGL, circular/ring layout with raycast picking, orbit drag, and hover tooltips.
- **Backend / Analysis Core**: Node.js 20 / Express (stub), AST Parser (Tree-sitter / TypeScript Compiler API), Git mining (simple-git).
- **Graph Storage & Knowledge Engine**: In-memory Graph Engine + Neo4j / Memgraph Cypher query compatibility.
- **Agent Orchestration**: Kiro Model Context Protocol (MCP) tool bindings with multi-agent coordination over Server-Sent Events.
- **Deployment**: $0 Free-Tier compatible (Vercel for Web, Render for API, or single-container Docker Compose).

## Code Standards
- TypeScript: Strict typing enabled, zero `any` types in core domain contracts.
- Error Handling: Typed domain errors with structured recovery paths.
- Styling: Obsidian dark mode, glassmorphism, responsive high-DPI canvas.
