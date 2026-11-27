import React, { useState, useMemo } from "react";
import { INITIAL_NODES, INITIAL_EDGES, GraphNode } from "./data/mockGraph";
import { GraphCanvas } from "./components/GraphCanvas";
import { InspectorModal } from "./components/InspectorModal";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Skull, Layers, Sparkles, BookOpen } from "lucide-react";

export const App: React.FC = () => {
  const [nodes] = useState(INITIAL_NODES);
  const [edges] = useState(INITIAL_EDGES);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [filter, setFilter] = useState<"all" | "zombie" | "core">("all");

  const filteredNodes = useMemo(() => {
    return nodes.filter((n) => {
      if (filter === "zombie") return n.type === "zombie";
      if (filter === "core") return n.type === "core" || n.type === "service";
      return true;
    });
  }, [nodes, filter]);

  // Only pass edges where both endpoints exist in the current filtered set
  const filteredEdges = useMemo(() => {
    const filteredNodeIds = new Set(filteredNodes.map((n) => n.id));
    return edges.filter(
      (e) => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target)
    );
  }, [edges, filteredNodes]);

  const zombieCount = useMemo(() => nodes.filter((n) => n.type === "zombie").length, [nodes]);
  const avgHealth = useMemo(
    () => Math.round(nodes.reduce((acc, n) => acc + n.health, 0) / nodes.length),
    [nodes]
  );

  return (
    <ErrorBoundary>
      <div className="relative w-screen h-screen bg-[#090a0f] text-slate-100 flex flex-col overflow-hidden">
      {/* Top HUD Header */}
      <header className="absolute top-0 left-0 right-0 z-40 p-4 flex items-center justify-between glass-panel border-b border-white/5 pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wider text-white flex items-center gap-2">
              PHANTASM{" "}
              <span className="text-[10px] font-mono py-0.5 px-2 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                Kiroween 2026
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Forensic Architectural Knowledge Graph &bull; Architect: Ju-Nine
            </p>
          </div>
        </div>

        {/* Global System Stats */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 px-4 py-1.5 rounded-lg glass-panel text-xs">
            <div>
              <span className="text-slate-400">Total Modules: </span>
              <span className="font-bold text-slate-100">{nodes.length}</span>
            </div>
            <div>
              <span className="text-slate-400">System Health: </span>
              <span className="font-bold text-emerald-400">{avgHealth}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Skull className="w-3.5 h-3.5 text-red-400" />
              <span className="text-slate-400">Zombie Nodes: </span>
              <span className="font-bold text-red-400">{zombieCount}</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10 text-xs">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-md transition ${
                filter === "all" ? "bg-white/20 text-white font-medium" : "text-slate-400 hover:text-white"
              }`}
            >
              All Topology
            </button>
            <button
              onClick={() => setFilter("zombie")}
              className={`px-3 py-1 rounded-md transition flex items-center gap-1.5 ${
                filter === "zombie"
                  ? "bg-red-500/20 text-red-300 font-medium border border-red-500/30"
                  : "text-slate-400 hover:text-red-400"
              }`}
            >
              <Skull className="w-3.5 h-3.5" /> Zombie Only
            </button>
            <button
              onClick={() => setFilter("core")}
              className={`px-3 py-1 rounded-md transition ${
                filter === "core"
                  ? "bg-emerald-500/20 text-emerald-300 font-medium border border-emerald-500/30"
                  : "text-slate-400 hover:text-emerald-400"
              }`}
            >
              Active Core
            </button>
          </div>
        </div>
      </header>

      {/* Main 3D Canvas Viewport */}
      <main className="w-full h-full relative">
        <GraphCanvas
          nodes={filteredNodes}
          edges={filteredEdges}
          selectedNode={selectedNode}
          onSelectNode={(node) => setSelectedNode(node)}
        />

        {/* Legend Overlay */}
        <div className="absolute bottom-6 left-6 z-30 glass-panel p-3.5 rounded-xl text-xs space-y-2 pointer-events-auto border border-white/10">
          <p className="font-semibold text-slate-300 flex items-center gap-1.5 pb-1 border-b border-white/5">
            <Layers className="w-3.5 h-3.5 text-emerald-400" /> Forensic Legend
          </p>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
            <span>Healthy Active Module (Score &gt; 80)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50" />
            <span>Decaying Module (Author Churn / High Debt)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/50" />
            <span>Zombie Module (Abandoned / Unused)</span>
          </div>
          <div className="pt-1 text-[11px] text-slate-400 border-t border-white/5 flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-purple-400" /> Click any node to summon Seance Swarm
          </div>
        </div>
      </main>

      {/* Side Inspector Modal */}
      <InspectorModal node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  </ErrorBoundary>
);
};
