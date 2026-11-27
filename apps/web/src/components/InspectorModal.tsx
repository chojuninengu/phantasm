import React, { useState, useEffect, useCallback, useRef } from "react";
import { GraphNode } from "../data/mockGraph";
import {
  X,
  Skull,
  ShieldCheck,
  Activity,
  GitCommit,
  Play,
  CheckCircle2,
  FileCode,
} from "lucide-react";

interface InspectorModalProps {
  node: GraphNode | null;
  onClose: () => void;
}

export const InspectorModal: React.FC<InspectorModalProps> = ({ node, onClose }) => {
  const [isSeanceRunning, setIsSeanceRunning] = useState(false);
  const [seanceLogs, setSeanceLogs] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  // Reset seance state whenever the selected node changes
  useEffect(() => {
    setIsSeanceRunning(false);
    setSeanceLogs([]);
    setIsCompleted(false);
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
    return () => {
      timeoutsRef.current.forEach((t) => clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, [node?.id]);

  // Escape key closes the panel
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!node) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [node, handleKeyDown]);

  if (!node) return null;

  const healthColor =
    node.health >= 80 ? "#10b981" : node.health >= 50 ? "#f59e0b" : "#ef4444";

  const handleRunSeance = () => {
    setIsSeanceRunning(true);
    setSeanceLogs([]);
    setIsCompleted(false);
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];

    const steps = [
      `[Historian Agent] Mining Git commit DAG... Detected last author: ${node.author}`,
      `[Historian Agent] Warning: Author has zero activity in past 12 months. Ghost author flagged.`,
      `[Cryptographer Agent] Parsing AST symbols with Tree-sitter... Found ${node.astSymbolCount} function interfaces.`,
      `[Mortician Agent] Reachability calculation: Inbound calls = ${node.incomingCalls}. Isolated zombie status verified.`,
      `[Suture Engine] Loading Kiro Spec .kiro/specs/zombie_resurrection/...`,
      `[Suture Engine] Executing Wave 1: AST interface extraction and adapter generation.`,
      `[Suture Engine] Executing Wave 2: Synthesizing Vitest unit test suite (Target: 90% branch coverage).`,
      `[Kiro Pre-AST Guard] Hook passed: Zero syntax regressions detected.`,
      `[Suture Engine] Wave 3 Complete: Synthesized PR branch 'refactor/${node.id}-resurrected'.`,
    ];

    steps.forEach((step, index) => {
      const timeoutId = window.setTimeout(() => {
        setSeanceLogs((prev) => [...prev, step]);
        if (index === steps.length - 1) {
          setIsSeanceRunning(false);
          setIsCompleted(true);
        }
      }, (index + 1) * 600);
      timeoutsRef.current.push(timeoutId);
    });
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-xl glass-panel-glow border-l border-emerald-500/30 p-6 z-50 flex flex-col shadow-2xl overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          {node.type === "zombie" ? (
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30">
              <Skull className="w-5 h-5" />
            </div>
          ) : (
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
          )}
          <div>
            <h2 className="text-lg font-semibold text-white tracking-wide">{node.name}</h2>
            <p className="text-xs text-slate-400 font-mono">{node.path}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close inspector (Escape)"
          title="Close (Escape)"
          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Health bar */}
      <div className="mt-4 mb-1">
        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
          <span>Module Health</span>
          <span style={{ color: healthColor }} className="font-bold font-mono">
            {node.health}%
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${node.health}%`, backgroundColor: healthColor }}
          />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-3 my-4">
        <div className="p-3 rounded-lg glass-panel text-center">
          <p className="text-xs text-slate-400">Health Score</p>
          <p className="text-xl font-bold mt-1" style={{ color: healthColor }}>
            {node.health}%
          </p>
        </div>
        <div className="p-3 rounded-lg glass-panel text-center">
          <p className="text-xs text-slate-400">Lines of Code</p>
          <p className="text-xl font-bold text-slate-200 mt-1">{node.linesOfCode}</p>
        </div>
        <div className="p-3 rounded-lg glass-panel text-center">
          <p className="text-xs text-slate-400">AST Symbols</p>
          <p className="text-xl font-bold text-slate-200 mt-1">{node.astSymbolCount}</p>
        </div>
      </div>

      {/* Forensic Provenance */}
      <div className="p-4 rounded-lg glass-panel mb-4 space-y-2 text-xs">
        <div className="flex justify-between items-center text-slate-300">
          <span className="flex items-center gap-1.5 text-slate-400">
            <GitCommit className="w-4 h-4 text-purple-400" /> Primary Author:
          </span>
          <span className={node.isGhostAuthor ? "text-amber-400 font-medium" : "text-slate-200"}>
            {node.author} {node.isGhostAuthor && "(Ghost Author)"}
          </span>
        </div>
        <div className="flex justify-between items-center text-slate-300">
          <span className="text-slate-400">Last Modified:</span>
          <span
            className={
              node.lastModifiedDaysAgo > 180 ? "text-red-400 font-medium" : "text-slate-200"
            }
          >
            {node.lastModifiedDaysAgo} days ago
          </span>
        </div>
        <div className="flex justify-between items-center text-slate-300">
          <span className="text-slate-400">Inbound Callers:</span>
          <span
            className={node.incomingCalls === 0 ? "text-red-400 font-bold" : "text-slate-200"}
          >
            {node.incomingCalls}{" "}
            {node.incomingCalls === 0 && (
              <span className="text-red-400">(Orphaned / Zombie)</span>
            )}
          </span>
        </div>
        <div className="flex justify-between items-center text-slate-300">
          <span className="text-slate-400">Outbound Calls:</span>
          <span className="text-slate-200">{node.outgoingCalls}</span>
        </div>
        <p className="pt-2 text-slate-400 border-t border-white/5">{node.description}</p>
      </div>

      {/* Action CTA */}
      <div className="mb-4">
        <button
          onClick={handleRunSeance}
          disabled={isSeanceRunning || isCompleted}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition shadow-lg shadow-emerald-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSeanceRunning ? (
            <>
              <Activity className="w-4 h-4 animate-spin text-white" />
              Executing Kiro Spec Waves...
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Seance Complete
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              Summon Seance Swarm (Resurrect Module)
            </>
          )}
        </button>
      </div>

      {/* Seance Log Output */}
      {seanceLogs.length > 0 && (
        <div className="flex-1 rounded-lg bg-black/60 border border-emerald-500/20 p-4 font-mono text-xs overflow-y-auto space-y-2">
          <div className="flex items-center justify-between text-emerald-400 font-bold pb-2 border-b border-emerald-500/20">
            <span>SEANCE REASONING STREAM</span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> VERIFIED
              </span>
            )}
          </div>
          {seanceLogs.map((log, i) => (
            <p key={i} className="text-slate-300 leading-relaxed">
              <span className="text-emerald-500 font-bold">&gt;</span> {log}
            </p>
          ))}
          {isCompleted && (
            <div className="mt-4 p-3 rounded bg-emerald-950/40 border border-emerald-500/40 text-emerald-300">
              <p className="font-bold flex items-center gap-1.5">
                <FileCode className="w-4 h-4" /> PR Branch Ready: refactor/{node.id}-resurrected
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Kiro Spec tasks completed. Unit test coverage: 94%. Zero breaking changes.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
