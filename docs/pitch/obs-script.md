# OBS Studio Recording Script: PHANTASM Demo Video

**Target Video Length**: 2 minutes 30 seconds (within the 3-minute limit)  
**Presenter**: Ju-Nine  
**Setup**: OBS Studio -  Browser window (localhost:3000) full screen + microphone

---

## Act 1: The Hook (0:00 - 0:30)

**OBS Scene**: Camera or title slide -  *"The Nightmare of Haunted Codebases"*

> "Hi everyone, I am Ju-Nine, and today I want to talk about something every engineering team dreads: the Haunted Codebase.
> Senior architects leave. Legacy systems pile up. Developers become terrified to touch critical modules because nobody knows what will break.
> Static linters only see syntax. They cannot see who wrote it, when it was last touched, or whether anyone still calls it.
> To fix this, I built PHANTASM."

---

## Act 2: The 3D Forensic Canvas (0:30 - 1:10)

**OBS Scene**: Browser on `localhost:3000` -  full screen, graph auto-rotating

> "Here is PHANTASM running live against a demo architectural graph with 10 nodes.
> Instead of guessing, PHANTASM fuses two data sources: static AST symbol trees, and Git commit history.
> Healthy services glow emerald green. Decaying modules with ghost authors pulse amber. And drifting on the outer ring, in red, are zombie modules -  abandoned code with zero inbound callers."

**What to do**:
- Let the graph auto-rotate for a few seconds so judges see the 3D depth
- Hover over `OldPaymentProcessor.js` -  the tooltip will pop up showing health: 22% with a red health bar
- Hover over `APIGateway.ts` -  health 97%, full green bar

> "I can hover any node for a quick forensic snapshot -  health score, last commit, author."

**What to do**:
- Click and drag to orbit the constellation manually
- Then click the **Zombie Only** filter pill in the top-right HUD

> "Filtering to zombie-only view isolates the abandoned clusters from the healthy core -  instantly visible for a code review or sprint planning session."

---

## Act 3: The Seance Swarm in Action (1:10 - 1:55)

**OBS Scene**: Click on `OldPaymentProcessor.js` -  inspector panel slides in from the right

> "When I select this legacy payment processor, the inspector opens its full forensic dossier.
> Written 410 days ago by David Vance -  a departed engineer. Health score 22. Zero inbound callers.
> I will now summon the Seance Swarm."

**What to do**: Click the green **Summon Seance Swarm** button

> "Watch the live reasoning stream. The Historian Agent mines the Git DAG and flags the ghost author.
> The Cryptographer maps 52 AST symbol boundaries.
> The Mortician confirms zombie status -  zero inbound callers, isolated subgraph.
> And the Suture Engine executes a Kiro Spec wave: Wave 1 extracts interfaces, Wave 2 generates a Vitest suite at 94% branch coverage, Wave 3 opens a pull request branch."

**Wait for the green "PR Branch Ready" panel to appear.**

> "In under 30 seconds, a haunted module has a resurrection PR ready for review."

---

## Act 4: Kiro-Native Architecture (1:55 - 2:25)

**OBS Scene**: Quick switch to Kiro / VS Code showing `.kiro/` directory tree

> "Everything in PHANTASM is built natively on Kiro's spec-driven architecture.
> `.kiro/specs/zombie_resurrection/` defines the 3-wave task dependency graph.
> `.kiro/steering/` locks architectural conventions so agents never drift.
> `.kiro/hooks/` runs pre-AST guard validation -  blocking any mutation that introduces syntax regressions.
> The entire engineering history is documented in four numbered ADRs."

---

## Act 5: Close (2:25 - 2:30)

> "PHANTASM is fully open-source, deployable for zero dollars, and built to give every zombie module a second life.
> Thank you -  and happy Kiroween. 👻"

---

## Checklist Before Recording
- [ ] `npm run dev` running in `apps/web` -  confirm at localhost:3000
- [ ] Browser zoom at 100%, full screen, no extensions visible
- [ ] Microphone tested -  no background noise
- [ ] OBS scene set to 1920×1080, 60fps if possible
- [ ] Do one dry run of the full 2m30s flow before recording

## Key Interaction Timing
| Timestamp | Action |
|-----------|--------|
| 0:30 | Switch to browser -  graph is rotating |
| 0:45 | Hover a zombie node (tooltip appears) |
| 0:58 | Drag orbit the graph |
| 1:05 | Click Zombie Only filter |
| 1:10 | Click `OldPaymentProcessor.js` node |
| 1:25 | Click Summon Seance Swarm button |
| 1:50 | Wait for PR Branch Ready card |
| 1:55 | Switch to Kiro showing `.kiro/` |
| 2:25 | Closing words |
