# ADR-0004: Spatial 3D WebGL Visualization for Code Topology

**Date**: 2026-11-13
**Status**: accepted
**Deciders**: Ju-Nine

## Context

Complex software architectures consist of hundreds of interdependent files, functions, and modules. Visualizing these relationships as flat 2D trees or static tables fails to communicate node density, central hubs, and isolated clusters. Furthermore, in competitive hackathons, visual appeal and intuitive spatial understanding are critical for winning presentation scores.

## Decision

We build an interactive 3D force-directed graph canvas using Three.js and WebGL within a Next.js 15 application. The interface employs an obsidian dark aesthetic where node color, size, and particle effects directly convey code health (healthy modules glow green, decaying modules pulsate amber, and dead code drifts as grey fragments).

## Alternatives Considered

### Alternative 1: Flat 2D HTML/SVG Network Diagram
- **Pros**: Lower GPU overhead and easier standard DOM styling.
- **Cons**: Severe visual clutter and overlap when rendering over 50 nodes, low visual impact for demo video presentation.
- **Why not**: 2D layouts do not scale cleanly to enterprise-grade dependency topologies.

### Alternative 2: Text-Only Terminal CLI
- **Pros**: Lightweight and zero frontend dependencies.
- **Cons**: Poor presentation quality for hackathon judges, difficult to grasp spatial relationships at a glance.
- **Why not**: Fails to capture the Costume Contest and Design judging categories.

## Consequences

### Positive
- Memorable, high-impact demonstration experience for hackathon judges and video demos.
- Natural clustering of related modules through 3D physics simulation.
- Direct interaction: clicking a 3D node immediately opens its inspection HUD and refactoring controls.

### Negative
- Requires WebGL support in the user's browser.
- Slightly higher frontend bundle size due to Three.js dependencies.

### Risks
- High node counts could degrade frame rates on low-end hardware. Mitigation: Offload graph physics to a Web Worker and limit particle counts adaptively based on FPS.
