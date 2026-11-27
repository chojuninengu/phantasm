# ADR-0002: Multi-Agent Seance Swarm with Role Specialization

**Date**: 2026-11-13
**Status**: accepted
**Deciders**: Ju-Nine

## Context

Using a single monolithic prompt to analyze Git logs, parse AST dependencies, assess architectural decay, and generate verified pull requests leads to severe cognitive overload, high token usage, and inconsistent reasoning. Monolithic prompts also make it difficult to trace which sub-task failed during an automated refactoring run.

## Decision

We orchestrate a specialized four-agent swarm using the Model Context Protocol (MCP) where each agent handles a distinct role:
1. The Historian Agent: Traces Git commit lineages, identifies ghost authors, and calculates churn frequency.
2. The Cryptographer Agent: Parses AST syntax trees and extracts interface contracts.
3. The Mortician Agent: Executes reachability algorithms to detect zombie code and phantom dependencies.
4. The Suture Engine: Synthesizes modernized code adapters and generates unit tests with zero-breaking change guarantees.

## Alternatives Considered

### Alternative 1: Single Monolithic Coding Agent
- **Pros**: Simpler pipeline with fewer tool definitions.
- **Cons**: High hallucination rate, token context saturation, and lack of specialized reasoning paths.
- **Why not**: Monolithic agents cannot reliably maintain forensic depth across both git history and AST structures simultaneously.

### Alternative 2: Sequential Rigid Bash Pipeline
- **Pros**: Fast deterministic execution for static checks.
- **Cons**: No adaptive reasoning or autonomous error recovery when encountering ambiguous legacy code patterns.
- **Why not**: Lacks the intelligence needed to synthesize backward-compatible adapters and comprehensive unit tests.

## Consequences

### Positive
- Strict separation of concerns where each agent focuses on a single domain.
- Transparent audit trail displayed in the user interface showing each agent's deductions in real time.
- Modular toolset where individual agents can be tested and upgraded independently.

### Negative
- Requires coordinating state and message handoffs between multiple agents.
- Higher initial prompt configuration and tool definition overhead.

### Risks
- Potential agent communication latency. Mitigation: Parallelize independent discovery passes (Historian and Cryptographer) before invoking the Suture Engine.
