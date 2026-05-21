"use client";

import { Map, Sparkles, Target, Clock, ListChecks, History, Eye, EyeOff } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState, useCallback } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  useReactFlow,
  Position,
  MarkerType,
  Handle,
  NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ZoomIn, ZoomOut, Maximize2, CheckCircle } from "lucide-react";

type Phase = {
  phase: string;
  title: string;
  duration: string;
  items: string[];
};

type Roadmap = {
  id?: number;
  target_role: string;
  phases: Phase[];
};

const themePresets = [
  { name: "Violet", phase: "#7c3aed", task: "#6366f1", wire: "#a78bfa" },
  { name: "Emerald", phase: "#059669", task: "#10b981", wire: "#6ee7b7" },
  { name: "Ocean", phase: "#2563eb", task: "#0ea5e9", wire: "#7dd3fc" },
  { name: "Rose", phase: "#e11d48", task: "#f43f5e", wire: "#fda4af" },
  { name: "Amber", phase: "#d97706", task: "#f59e0b", wire: "#fcd34d" },
];

type PhaseData = { label: string; subtitle: string; duration: string; color?: string };
type TaskData = { label: string; index: number; color?: string };

function PhaseNode({ data }: NodeProps) {
  const d = data as unknown as PhaseData;
  const color = d.color || "#7c3aed";
  return (
    <div className="relative group">
      <Handle type="target" position={Position.Top} style={{ backgroundColor: color }} className="!w-3 !h-3" />
      <div
        className="px-5 py-4 rounded-2xl min-w-[180px] text-white transition-all duration-300 cursor-grab hover:scale-105 hover:shadow-xl border-2 shadow-lg"
        style={{ backgroundColor: color, borderColor: color }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Target className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider opacity-90">{d.label}</span>
        </div>
        <div className="font-bold text-lg">{d.subtitle}</div>
        <div className="flex items-center gap-1.5 text-xs opacity-80 mt-2">
          <Clock className="h-3 w-3" />
          {d.duration}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ backgroundColor: color }} className="!w-3 !h-3" />
    </div>
  );
}

function TaskNode({ data }: NodeProps) {
  const d = data as unknown as TaskData;
  const color = d.color || "#6366f1";
  return (
    <div className="relative group">
      <Handle type="target" position={Position.Top} style={{ backgroundColor: color }} className="!w-2.5 !h-2.5" />
      <div
        className="px-4 py-3 rounded-xl min-w-[150px] text-white transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg border-2 shadow-md"
        style={{ backgroundColor: color, borderColor: color }}
      >
        <div className="flex items-center gap-1.5 mb-1.5">
          <CheckCircle className="h-3 w-3" />
          <span className="text-xs font-bold uppercase tracking-wider opacity-90">Week {d.index}</span>
        </div>
        <div className="text-sm font-medium truncate">{d.label}</div>
      </div>
      <Handle type="source" position={Position.Bottom} style={{ backgroundColor: color }} className="!w-2.5 !h-2.5" />
    </div>
  );
}

const nodeTypes = { phase: PhaseNode, task: TaskNode };

function FlowControls() {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  return (
    <div className="absolute top-3 left-3 z-10 flex gap-1.5">
      {[
        { icon: ZoomIn, action: () => zoomIn(), title: "Zoom In" },
        { icon: ZoomOut, action: () => zoomOut(), title: "Zoom Out" },
        { icon: Maximize2, action: () => fitView({ padding: 0.2 }), title: "Fit View" },
      ].map(({ icon: Icon, action, title }) => (
        <button
          key={title}
          onClick={action}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-background/90 backdrop-blur border shadow-sm hover:bg-accent transition-all"
          title={title}
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}

function RoadmapFlow({ phases }: { phases: Phase[] }) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [themeIdx, setThemeIdx] = useState(0);
  const [showMiniMap, setShowMiniMap] = useState(true);
  const theme = themePresets[themeIdx];

  const onReset = useCallback(() => {
    setThemeIdx(0);
  }, []);

  useEffect(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    const spacingX = 300;
    const startX = -(phases.length - 1) * spacingX / 2;

    phases.forEach((p, pi) => {
      const pid = `phase-${pi}`;
      const px = startX + pi * spacingX;
      newNodes.push({ id: pid, type: "phase", position: { x: px, y: 25 }, data: { label: p.phase, subtitle: p.title, duration: p.duration, color: theme.phase } });
      if (pi > 0) newEdges.push({ id: `e-p-${pi}`, source: `phase-${pi - 1}`, target: pid, type: "smoothstep", animated: true, style: { stroke: theme.wire, strokeWidth: 3 }, markerEnd: { type: MarkerType.ArrowClosed, color: theme.wire } });

      const taskGap = 210;
      const tStartX = px - ((p.items.length - 1) * taskGap) / 2;
      p.items.forEach((item, ii) => {
        const tid = `task-${pi}-${ii}`;
        newNodes.push({ id: tid, type: "task", position: { x: tStartX + ii * taskGap, y: 160 }, data: { label: item, index: ii + 1, color: theme.task } });
        newEdges.push({ id: `e-t-${pi}-${ii}`, source: pid, target: tid, type: "smoothstep", animated: true, style: { stroke: theme.wire, strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: theme.wire } });
      });
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [phases, theme]);

  if (!phases.length) return null;

  return (
    <div className="h-[460px] rounded-xl border overflow-hidden bg-gradient-to-b from-muted/30 to-background">
      <ReactFlowProvider>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.25 }}
          attributionPosition="bottom-left"
        >
          <FlowControls />
          <Background color="var(--border)" gap={24} size={1} />
          <Controls showInteractive={false} className="!rounded-xl !border !shadow-sm !bg-background/90 !backdrop-blur" />
          {showMiniMap && <MiniMap nodeColor={(n) => (n.type === "phase" ? theme.phase : theme.task)} maskColor="oklch(0 0 0 / 0.15)" className="!rounded-xl !border !shadow-sm" />}
        </ReactFlow>

        <div className="absolute top-3 right-3 z-10 flex items-center gap-2 bg-background/90 backdrop-blur border rounded-xl px-3 py-2 shadow-sm">
          <span className="text-xs font-medium text-muted-foreground mr-1">Theme:</span>
          {themePresets.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setThemeIdx(i)}
              className={`h-6 w-6 rounded-full border-2 transition-all hover:scale-110 ${i === themeIdx ? "border-foreground scale-110" : "border-transparent"}`}
              style={{ backgroundColor: t.phase }}
              title={t.name}
            />
          ))}
          <div className="w-px h-5 bg-border mx-1" />
          <button
            onClick={() => setShowMiniMap(!showMiniMap)}
            className={`p-1 rounded-md transition-colors ${showMiniMap ? "text-foreground" : "text-muted-foreground"}`}
            title={showMiniMap ? "Hide minimap" : "Show minimap"}
          >
            {showMiniMap ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          </button>
        </div>
      </ReactFlowProvider>
    </div>
  );
}

export default function RoadmapPage() {
  const [targetRole, setTargetRole] = useState("AI Engineer");
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [history, setHistory] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/roadmaps");
        if (!res.ok) return;
        const data = await res.json();
        setHistory(data);
        if (data[0]) setRoadmap(data[0]);
      } catch { setHistory([]); }
    }
    void load();
  }, []);

  const generate = async () => {
    if (!targetRole.trim()) return;
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/roadmaps", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ targetRole }) });
      const data = await res.json().catch(() => null);
      if (!res.ok) { setError("Failed to generate roadmap."); setLoading(false); return; }
      setRoadmap(data);
      setHistory((cur) => [data, ...cur]);
    } catch { setError("Connection failed. Try again."); }
    setLoading(false);
  };

  const phases = roadmap?.phases ?? [];

  return (
    <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 text-white shadow-md">
          <Map className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Career Roadmap</h1>
          <p className="text-sm text-muted-foreground">Your personalized path to success</p>
        </div>
      </div>

      <Card className="border shadow-sm">
        <CardContent className="p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1 relative">
              <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && generate()}
                placeholder="Target role, e.g. AI Engineer"
                className="w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary outline-none transition-all"
              />
            </div>
            <Button onClick={generate} disabled={loading || !targetRole.trim()} className="gap-2 rounded-xl shrink-0">
              <Sparkles className="h-4 w-4" />
              {loading ? "Generating..." : "Generate Roadmap"}
            </Button>
          </div>
          {error && (
            <div className="mt-3 text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-2.5 border border-destructive/20">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {roadmap && (
        <div className="space-y-4 animate-[fade-in_0.3s_ease-out]">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="rounded-full gap-1.5">
              <ListChecks className="h-3.5 w-3.5" />
              {roadmap.target_role}
            </Badge>
            <Badge variant="outline" className="rounded-full gap-1.5">
              <Map className="h-3.5 w-3.5" />
              {phases.length} phases
            </Badge>
          </div>

          <Card className="border shadow-sm overflow-hidden">
            <div className="p-1">
              <RoadmapFlow phases={phases} />
            </div>
          </Card>
        </div>
      )}

      {history.length > 1 && (
        <Card className="border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <History className="h-4 w-4" />
              Saved Roadmaps
            </CardTitle>
            <CardDescription>Click to view a previously generated roadmap</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {history.slice(1, 6).map((item, i) => (
                <button
                  key={`${item.id ?? item.target_role}-${i}`}
                  onClick={() => setRoadmap(item)}
                  className="group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all hover:bg-accent hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-violet-500/5 group-hover:scale-110 transition-transform">
                    <Map className="h-4 w-4 text-violet-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{item.target_role}</p>
                    <p className="text-xs text-muted-foreground">{item.phases?.length || 0} phases</p>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}