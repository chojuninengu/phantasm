# ADR-0001: Hybrid Symbolic AST and Git DAG Knowledge Graph

**Date**: 2026-11-13
**Status**: accepted
**Deciders**: Ju-Nine

## Context

Traditional static code linters and analysis tools inspect source code at a single snapshot in time. They lack awareness of commit churn velocity, departed author ownership, and cross-module historical co-change patterns. Pure LLM coding agents, when provided with partial files without dependency context, hallucinate relationships and fail to identify dead code accurately. We need a verifiable, deterministic representation of codebase architecture that unifies syntax trees and version control history.

## Decision

We build a hybrid property knowledge graph that combines deterministic Abstract Syntax Tree (AST) call-graph extraction with Git commit Directed Acyclic Graph (DAG) archaeology. The graph models entities (CodeSymbol, Module, Author, Commit, ADR) and relationships (CALLS, AUTHORED_BY, DECAYS_FROM, CO_CHANGES_WITH).

## Alternatives Considered

### Alternative 1: Pure LLM Context Ingestion (RAG over raw files)
- **Pros**: Simple to set up using vector embeddings.
- **Cons**: High hallucination rate on call dependencies, no understanding of cyclical imports or dead code reachability.
- **Why not**: Cannot reliably prove that an uncalled function is safe to delete.

### Alternative 2: Traditional Relational SQL Database
- **Pros**: Familiar query patterns and rigid table schemas.
- **Cons**: Poor performance when traversing deep, recursive multi-hop dependency graphs.
- **Why not**: Traversal of call-chains and blast-radius calculations require native graph traversal algorithms.

## Consequences

### Positive
- Autonomous agents query factual ground truth dependencies through Graph-RAG rather than guessing.
- Developers can immediately identify decaying modules, ghost authors, and high-risk nexus files.
- Provides mathematical reachability checks for safe dead code elimination.

### Negative
- Initial ingestion requires parsing the AST and scanning git logs before rendering.
- Requires in-memory graph synchronization when files are edited.

### Risks
- High repository size could increase initial graph indexing time. Mitigation: We cache AST symbols in memory and perform incremental git delta scans.
