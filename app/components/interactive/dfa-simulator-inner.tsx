import "@xyflow/react/dist/style.css";
import {
  Background,
  BaseEdge,
  Controls,
  EdgeLabelRenderer,
  type EdgeProps,
  Handle,
  MarkerType,
  type Node,
  type NodeProps,
  Position,
  ReactFlow,
} from "@xyflow/react";
import { Play, RotateCcw, StepForward } from "lucide-react";
import { memo, useEffect, useMemo, useState } from "react";
import { InteractiveFrame } from "./client-frame";

interface DFAStateNodeData extends Record<string, unknown> {
  label: string;
  isStart?: boolean;
  isAccepting?: boolean;
  isActive?: boolean;
}

type DFAStateNode = Node<DFAStateNodeData, "dfaState">;

function DFAStateNodeComponent({ data }: NodeProps<DFAStateNode>) {
  return (
    <div className="relative flex items-center justify-center">
      {data.isStart && (
        <span className="absolute -left-7 font-mono text-[10px] font-medium text-fd-muted-foreground">
          start →
        </span>
      )}
      <div
        className={`relative flex size-14 items-center justify-center rounded-full border-2 font-mono text-sm font-semibold transition-all ${
          data.isActive
            ? "border-fd-primary bg-fd-primary/15 text-fd-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-fd-primary)_20%,transparent)]"
            : "border-fd-border bg-fd-card text-fd-foreground"
        }`}
      >
        {data.isAccepting && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1 rounded-full border ${
              data.isActive ? "border-fd-primary/80" : "border-fd-border"
            }`}
          />
        )}
        {data.label}
      </div>

      <Handle
        id="t-src"
        type="source"
        position={Position.Top}
        className="!opacity-0"
      />
      <Handle
        id="t-tgt"
        type="target"
        position={Position.Top}
        className="!opacity-0"
      />
      <Handle
        id="r-src"
        type="source"
        position={Position.Right}
        className="!opacity-0"
      />
      <Handle
        id="r-tgt"
        type="target"
        position={Position.Right}
        className="!opacity-0"
      />
      <Handle
        id="b-src"
        type="source"
        position={Position.Bottom}
        className="!opacity-0"
      />
      <Handle
        id="b-tgt"
        type="target"
        position={Position.Bottom}
        className="!opacity-0"
      />
      <Handle
        id="l-src"
        type="source"
        position={Position.Left}
        className="!opacity-0"
      />
      <Handle
        id="l-tgt"
        type="target"
        position={Position.Left}
        className="!opacity-0"
      />
    </div>
  );
}

const MemoStateNode = memo(DFAStateNodeComponent);

interface CurvedEdgeData extends Record<string, unknown> {
  curve?: number;
  loop?: "top" | "bottom";
  label?: string;
}

function AutomataEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  markerEnd,
  style,
  data,
}: EdgeProps) {
  const edgeData = (data ?? {}) as CurvedEdgeData;
  let path = "";
  let labelX = (sourceX + targetX) / 2;
  let labelY = (sourceY + targetY) / 2;

  if (edgeData.loop) {
    const dir = edgeData.loop === "top" ? -1 : 1;
    const x1 = sourceX - 10;
    const x2 = sourceX + 10;
    const cy = sourceY + dir * 48;
    path = `M ${x1} ${sourceY} C ${x1 - 18} ${cy}, ${x2 + 18} ${cy}, ${x2} ${sourceY}`;
    labelX = sourceX;
    labelY = sourceY + dir * 40;
  } else {
    const curve = edgeData.curve ?? 0;
    const midX = (sourceX + targetX) / 2;
    const midY = (sourceY + targetY) / 2;
    const dx = targetX - sourceX;
    const dy = targetY - sourceY;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const cx = midX + nx * curve;
    const cy = midY + ny * curve;
    path = `M ${sourceX} ${sourceY} Q ${cx} ${cy} ${targetX} ${targetY}`;
    labelX = 0.25 * sourceX + 0.5 * cx + 0.25 * targetX;
    labelY = 0.25 * sourceY + 0.5 * cy + 0.25 * targetY;
  }

  return (
    <>
      <BaseEdge id={id} path={path} markerEnd={markerEnd} style={style} />
      {edgeData.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            }}
            className="nodrag nopan pointer-events-none absolute rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[11px] font-medium text-fd-foreground shadow-xs"
          >
            {edgeData.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}

const nodeTypes = { dfaState: MemoStateNode };
const edgeTypes = { automata: AutomataEdge };

interface DFAPreset {
  id: "ends-01" | "even-ones";
  title: string;
  description: string;
  defaultInput: string;
  startState: string;
  acceptStates: string[];
  transitions: Record<string, Record<"0" | "1", string>>;
  nodes: Array<{
    id: string;
    label: string;
    x: number;
    y: number;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
    sourceHandle: string;
    targetHandle: string;
    label: string;
    curve?: number;
    loop?: "top" | "bottom";
  }>;
}

const DFA_PRESETS: DFAPreset[] = [
  {
    id: "ends-01",
    title: "Ends with 01",
    description: "Accepts strings in {0, 1}* ending with suffix 01.",
    defaultInput: "10101",
    startState: "q0",
    acceptStates: ["q2"],
    transitions: {
      q0: { "0": "q1", "1": "q0" },
      q1: { "0": "q1", "1": "q2" },
      q2: { "0": "q1", "1": "q0" },
    },
    nodes: [
      { id: "q0", label: "q₀", x: 50, y: 110 },
      { id: "q1", label: "q₁", x: 220, y: 110 },
      { id: "q2", label: "q₂", x: 390, y: 110 },
    ],
    edges: [
      {
        id: "q0-q0",
        source: "q0",
        target: "q0",
        sourceHandle: "t-src",
        targetHandle: "t-tgt",
        label: "1",
        loop: "top",
      },
      {
        id: "q0-q1",
        source: "q0",
        target: "q1",
        sourceHandle: "r-src",
        targetHandle: "l-tgt",
        label: "0",
      },
      {
        id: "q1-q1",
        source: "q1",
        target: "q1",
        sourceHandle: "t-src",
        targetHandle: "t-tgt",
        label: "0",
        loop: "top",
      },
      {
        id: "q1-q2",
        source: "q1",
        target: "q2",
        sourceHandle: "r-src",
        targetHandle: "l-tgt",
        label: "1",
      },
      {
        id: "q2-q1",
        source: "q2",
        target: "q1",
        sourceHandle: "b-src",
        targetHandle: "b-tgt",
        label: "0",
        curve: 45,
      },
      {
        id: "q2-q0",
        source: "q2",
        target: "q0",
        sourceHandle: "b-src",
        targetHandle: "b-tgt",
        label: "1",
        curve: 85,
      },
    ],
  },
  {
    id: "even-ones",
    title: "Even # of 1s",
    description: "Accepts strings in {0, 1}* with an even count of 1s.",
    defaultInput: "101101",
    startState: "q0",
    acceptStates: ["q0"],
    transitions: {
      q0: { "0": "q0", "1": "q1" },
      q1: { "0": "q1", "1": "q0" },
    },
    nodes: [
      { id: "q0", label: "q₀", x: 110, y: 110 },
      { id: "q1", label: "q₁", x: 330, y: 110 },
    ],
    edges: [
      {
        id: "even-q0-q0",
        source: "q0",
        target: "q0",
        sourceHandle: "t-src",
        targetHandle: "t-tgt",
        label: "0",
        loop: "top",
      },
      {
        id: "even-q0-q1",
        source: "q0",
        target: "q1",
        sourceHandle: "r-src",
        targetHandle: "l-tgt",
        label: "1",
        curve: -32,
      },
      {
        id: "even-q1-q0",
        source: "q1",
        target: "q0",
        sourceHandle: "l-src",
        targetHandle: "r-tgt",
        label: "1",
        curve: -32,
      },
      {
        id: "even-q1-q1",
        source: "q1",
        target: "q1",
        sourceHandle: "t-src",
        targetHandle: "t-tgt",
        label: "0",
        loop: "top",
      },
    ],
  },
];

export default function DFASimulatorInner({
  preset = "ends-01",
}: {
  preset?: "ends-01" | "even-ones";
}) {
  const [selectedId, setSelectedId] = useState<"ends-01" | "even-ones">(preset);
  const dfa =
    DFA_PRESETS.find((item) => item.id === selectedId) ?? DFA_PRESETS[0];

  const [input, setInput] = useState(dfa.defaultInput);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const trace = useMemo(() => {
    const states = [dfa.startState];
    let current = dfa.startState;
    for (const ch of input) {
      if (ch !== "0" && ch !== "1") continue;
      current = dfa.transitions[current]?.[ch] ?? current;
      states.push(current);
    }
    return states;
  }, [dfa, input]);

  const clampedStep = Math.min(step, Math.max(0, trace.length - 1));
  const activeState = trace[clampedStep] ?? dfa.startState;
  const isFinished = clampedStep >= input.length;
  const isAccepted = isFinished && dfa.acceptStates.includes(activeState);

  useEffect(() => {
    if (!playing) return;
    if (clampedStep >= input.length) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStep((s) => s + 1);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, clampedStep, input.length]);

  const switchPreset = (next: DFAPreset) => {
    setPlaying(false);
    setSelectedId(next.id);
    setInput(next.defaultInput);
    setStep(0);
  };

  const flowNodes: DFAStateNode[] = useMemo(
    () =>
      dfa.nodes.map((node) => ({
        id: node.id,
        type: "dfaState",
        position: { x: node.x, y: node.y },
        data: {
          label: node.label,
          isStart: node.id === dfa.startState,
          isAccepting: dfa.acceptStates.includes(node.id),
          isActive: node.id === activeState,
        },
      })),
    [dfa, activeState],
  );

  const nextSymbol = input[clampedStep] as "0" | "1" | undefined;
  const flowEdges = useMemo(
    () =>
      dfa.edges.map((edge) => {
        const isNextTransition =
          !isFinished &&
          edge.source === activeState &&
          nextSymbol !== undefined &&
          edge.label === nextSymbol;
        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          sourceHandle: edge.sourceHandle,
          targetHandle: edge.targetHandle,
          type: "automata",
          animated: isNextTransition,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 16,
            height: 16,
            color: isNextTransition
              ? "var(--color-fd-primary)"
              : "var(--color-fd-muted-foreground)",
          },
          style: {
            strokeWidth: isNextTransition ? 2.2 : 1.5,
            stroke: isNextTransition
              ? "var(--color-fd-primary)"
              : "var(--color-fd-muted-foreground)",
          },
          data: {
            curve: edge.curve,
            loop: edge.loop,
            label: edge.label,
          },
        };
      }),
    [dfa.edges, activeState, isFinished, nextSymbol],
  );

  const tapeCells = useMemo(
    () =>
      input.split("").map((ch, pos) => ({
        slot: `tape-slot-${pos}`,
        ch,
        pos,
      })),
    [input],
  );

  return (
    <InteractiveFrame
      title="Interactive DFA Simulator"
      subtitle={dfa.description}
      badge="React Flow · Interactive"
      footer="Double circle indicates an accepting state. Drag nodes or use the canvas controls to inspect transitions."
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {DFA_PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchPreset(item)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                item.id === dfa.id
                  ? "border-fd-primary/40 bg-fd-primary/15 text-fd-primary"
                  : "border-fd-border bg-fd-background text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <span
          className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${
            !isFinished
              ? "border-fd-border bg-fd-secondary text-fd-muted-foreground"
              : isAccepted
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-400"
          }`}
        >
          {!isFinished
            ? `Step ${clampedStep} / ${input.length}`
            : isAccepted
              ? `ACCEPTED (${activeState})`
              : `REJECTED (${activeState})`}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-xs text-fd-muted-foreground">
          <span>Input:</span>
          <input
            type="text"
            value={input}
            maxLength={14}
            onChange={(e) => {
              const sanitized = e.target.value.replace(/[^01]/g, "");
              setPlaying(false);
              setInput(sanitized);
              setStep(0);
            }}
            placeholder="0101"
            className="w-36 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1 font-mono text-xs text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          />
        </label>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isFinished}
            onClick={() => setStep((s) => Math.min(input.length, s + 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-accent disabled:opacity-45"
          >
            <StepForward className="size-3.5" aria-hidden="true" />
            Step
          </button>
          <button
            type="button"
            onClick={() => {
              if (isFinished) {
                setStep(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-fd-primary px-2.5 py-1 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            <Play className="size-3" aria-hidden="true" />
            {playing ? "Pause" : isFinished ? "Replay" : "Run"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-1 rounded-xl border border-fd-border/70 bg-fd-background/60 px-3 py-2 font-mono text-xs">
        <span className="mr-1 text-[11px] text-fd-muted-foreground">Tape:</span>
        {tapeCells.length === 0 ? (
          <span className="text-fd-muted-foreground">ε (empty string)</span>
        ) : (
          tapeCells.map((cell) => {
            const isCurrent = cell.pos === clampedStep && !isFinished;
            const isRead = cell.pos < clampedStep;
            return (
              <span
                key={cell.slot}
                className={`inline-flex size-6 items-center justify-center rounded-md border transition-colors ${
                  isCurrent
                    ? "border-fd-primary bg-fd-primary/15 font-bold text-fd-primary"
                    : isRead
                      ? "border-fd-border/60 bg-fd-secondary/60 text-fd-muted-foreground"
                      : "border-fd-border bg-fd-card text-fd-foreground"
                }`}
              >
                {cell.ch}
              </span>
            );
          })
        )}
      </div>

      <div
        data-fd-flow=""
        className="h-64 w-full overflow-hidden rounded-xl border border-fd-border bg-fd-background/70"
      >
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.3 }}
          proOptions={{ hideAttribution: true }}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnScroll={false}
        >
          <Background gap={20} size={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    </InteractiveFrame>
  );
}
