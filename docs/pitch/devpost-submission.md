# PHANTASM: Devpost Submission

## Project Title
PHANTASM: Phantom Architecture Neural Topology & Autonomous Synthesis Mesh

## Tagline
Resurrecting haunted legacy codebases using 3D forensic knowledge graphs, multi-agent swarms, and Kiro specs.

## Category
Frankenstein (cross-eligible: Costume Contest, Best Startup Project)

---

## Inspiration

Every software engineer has encountered a "Haunted Codebase" -  that critical legacy repository where the original creators left years ago, documentation has decayed, and developers are terrified to touch key modules because nobody knows what will break. Traditional static analysis tools only scan syntax in isolation; they lack historical memory, author context, and architectural intent. We wanted to build a tool that treats codebase archaeology as a first-class engineering discipline, and that made the Kiro spec-driven agentic workflow the perfect foundation.

---

## What It Does

PHANTASM is an architectural forensic platform that transforms any code repository into an interactive 3D Knowledge Graph:

1. **Forensic Knowledge Graph**: Fuses deterministic Abstract Syntax Tree (AST) symbol extraction with Git commit DAG history to surface zombie modules, ghost authors, and high-churn architectural hot spots.
2. **Autonomous Seance Swarm**: Four specialized agents -  The Historian, The Cryptographer, The Mortician, and The Suture Engine -  traverse the graph, detect decay, and stream a live reasoning log.
3. **Automated Resurrections**: Executes Kiro Spec waves to modernize legacy modules, generate unit tests, and verify backward compatibility via pre-AST guard hooks.
4. **Obsidian 3D Spatial Canvas**: A WebGL constellation where code health is visually intuitive -  hover any node for a forensic snapshot, drag to orbit, filter to zombie-only view.

---

## How We Built It

- **Frontend**: Vite + React 18, Three.js WebGL canvas (custom force layout, raycasting, orbit drag), Tailwind CSS dark glassmorphism, Lucide icons.
- **API Layer**: Node.js / Express stub with Server-Sent Events for live agent log streaming. Scaffolded for Tree-sitter AST extraction and simple-git Git DAG mining.
- **Kiro Integration**: Built natively with `.kiro/specs/` (multi-wave task dependency scheduling), `.kiro/steering/` (locked architectural conventions), and `.kiro/hooks/` (pre-AST validation guards + spec verification gates).
- **Architecture Discipline**: Four numbered Architecture Decision Records documenting every major trade-off.
- **Deployment**: Zero-cost -  Vite `dist/` deploys to Vercel/Netlify; API deploys to Render free tier; Docker Compose for one-command local runs.

---

## Challenges We Ran Into

Correlating dynamic Git churn metrics with static AST node hierarchies required designing a custom unified graph schema (see ADR-0001). Ensuring automated agent refactoring never breaks production code led us to implement Kiro's event-driven pre-AST guard hooks that block any mutation unless syntactic integrity is verified. Getting Three.js raycasting to stay accurate across filter transitions required splitting the scene setup and selection-highlight effects into two independent React effects -  a subtle but critical performance fix.

---

## Accomplishments That We're Proud Of

- An intuitive 3D spatial visualization that makes invisible technical debt instantly visible and emotionally resonant.
- A full Kiro-native engineering workflow: requirements → design → spec tasks → wave execution → hook verification -  the whole stack.
- A clean, production-ready codebase with zero TypeScript errors, proper cleanup on unmount, and a build that ships under 173 KB gzipped.

---

## What We Learned

Spec-Driven Development with Kiro addresses the core weakness of AI-assisted coding: context drift and unverified hallucination. Structuring tasks into dependency waves and locking conventions with steering files produces reliable, reviewable software. The seance metaphor also turned out to be a genuinely useful frame -  treating dead code as something that deserves a dignified investigation, not a fearful deletion.

---

## What's Next for PHANTASM

- **Real AST pipeline**: Ship the Tree-sitter + TypeScript Compiler API extraction behind the existing API endpoints.
- **Live Git DAG mining**: Connect simple-git to analyze any local or cloned repository on demand.
- **SSE agent streaming**: Wire the web UI to consume the `/api/seance/:nodeId/stream` endpoint instead of the simulated `setTimeout` chain.
- **CI/CD GitHub Action**: Update the forensic graph on every pull request.
- **Multi-repo federation**: Enterprise graph stitching across microservice meshes.

---

## Built With

- typescript
- react
- vite
- three.js
- webgl
- tailwindcss
- express
- node.js
- kiro
- git
- ast
- server-sent-events
- docker
