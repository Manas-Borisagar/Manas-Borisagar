import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface GraphNode {
  id: string;
  x: number;
  y: number;
}

const NODES: GraphNode[] = [
  { id: 'v1', x: 55, y: 80 },
  { id: 'v2', x: 150, y: 32 },
  { id: 'v3', x: 245, y: 80 },
  { id: 'v4', x: 150, y: 128 },
];

const EDGES: Array<[string, string]> = [
  ['v1', 'v2'],
  ['v2', 'v3'],
  ['v3', 'v4'],
  ['v4', 'v1'],
  ['v2', 'v4'],
];

const ADJACENCY: Record<string, string[]> = {
  v1: ['v2', 'v4'],
  v2: ['v1', 'v3', 'v4'],
  v3: ['v2', 'v4'],
  v4: ['v1', 'v2', 'v3'],
};

const GraphVerseSandbox: React.FC = () => {
  const [startNode, setStartNode] = useState<string>('v1');
  const [visited, setVisited] = useState<string[]>(['v1']);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const runBfs = (origin: string) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const order: string[] = [];
    const seen = new Set<string>([origin]);
    const queue = [origin];

    while (queue.length > 0) {
      const curr = queue.shift();
      if (!curr) break;
      order.push(curr);
      for (const neighbor of ADJACENCY[curr] ?? []) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    setVisited([]);
    setActiveNode(origin);

    order.forEach((nodeId, idx) => {
      const t = window.setTimeout(() => {
        setActiveNode(nodeId);
        setVisited((prev) => [...prev, nodeId]);
      }, idx * 480);
      timersRef.current.push(t);
    });
  };

  return (
    <div className="rounded-2xl bg-black/80 border border-white/10 p-4 md:p-5 space-y-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-zinc-400">BFS TRAVERSAL CANVAS</span>
        <span className="text-emerald-400">|V|=4, |E|=5</span>
      </div>

      <div className="rounded-xl bg-zinc-950 border border-white/10 p-2">
        <svg viewBox="0 0 300 160" className="w-full h-36" role="img" aria-label="Interactive Graph Canvas">
          {EDGES.map(([a, b]) => {
            const nodeA = NODES.find((n) => n.id === a);
            const nodeB = NODES.find((n) => n.id === b);
            if (!nodeA || !nodeB) return null;
            const edgeActive = visited.includes(a) && visited.includes(b);
            return (
              <line
                key={`${a}-${b}`}
                x1={nodeA.x}
                y1={nodeA.y}
                x2={nodeB.x}
                y2={nodeB.y}
                stroke={edgeActive ? '#34d399' : 'rgba(255,255,255,0.16)'}
                strokeWidth={edgeActive ? 2.2 : 1.5}
              />
            );
          })}

          {NODES.map((node) => {
            const isVisited = visited.includes(node.id);
            const isActive = activeNode === node.id;
            return (
              <g
                key={node.id}
                onClick={() => {
                  setStartNode(node.id);
                  runBfs(node.id);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill={isActive ? '#34d399' : isVisited ? 'rgba(16,185,129,0.22)' : '#09090b'}
                  stroke={isVisited ? '#34d399' : 'rgba(255,255,255,0.3)'}
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-semibold"
                  fill={isActive ? '#000000' : '#ffffff'}
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="text-[11px] font-mono text-zinc-400 truncate">
          Order: <span className="text-emerald-400">{visited.join(' → ')}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => runBfs(startNode)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono"
          >
            <Play className="w-3 h-3" aria-hidden="true" />
            <span>Run BFS</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setVisited([startNode]);
              setActiveNode(null);
            }}
            aria-label="Reset graph traversal"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GraphVerseSandbox;
