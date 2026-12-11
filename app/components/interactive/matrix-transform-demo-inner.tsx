import "mafs/core.css";
import { RotateCcw } from "lucide-react";
import { Coordinates, Mafs, Polygon, useMovablePoint, Vector } from "mafs";
import { useState } from "react";
import { InteractiveFrame } from "./client-frame";

type Matrix2x2 = [number, number, number, number];

interface MatrixPreset {
  label: string;
  matrix: Matrix2x2;
}

const PRESETS: MatrixPreset[] = [
  { label: "Shear", matrix: [1, 1, 0, 1] },
  { label: "Rotate 45°", matrix: [0.71, -0.71, 0.71, 0.71] },
  { label: "Scale", matrix: [1.5, 0, 0, 0.75] },
  { label: "Reflect", matrix: [-1, 0, 0, 1] },
  { label: "Singular", matrix: [1, 1, 0.5, 0.5] },
];

const DEFAULT_VECTOR: [number, number] = [1.5, 1];

export default function MatrixTransformDemoInner() {
  const [matrix, setMatrix] = useState<Matrix2x2>([1, 1, 0, 1]);
  const [a, b, c, d] = matrix;

  const vectorTip = useMovablePoint(DEFAULT_VECTOR, {
    color: "var(--color-fd-muted-foreground)",
  });

  const [vx, vy] = vectorTip.point;
  const tx = a * vx + b * vy;
  const ty = c * vx + d * vy;
  const det = a * d - b * c;

  // Transformed basis vectors and unit square vertices
  const iHat: [number, number] = [a, c];
  const jHat: [number, number] = [b, d];
  const unitSquare: [number, number][] = [[0, 0], iHat, [a + b, c + d], jHat];

  const updateEntry = (index: 0 | 1 | 2 | 3, value: number) => {
    setMatrix((prev) => {
      const next: Matrix2x2 = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <InteractiveFrame
      title="2×2 Linear Transformation Explorer"
      subtitle="Drag the grey input vector v or adjust matrix A to watch Av and the unit square deform in real time."
      badge="Mafs · Interactive"
      footer="Basis vectors î (green) and ĵ (amber) form the columns of A; det(A) measures the signed area scale of the shaded parallelogram."
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => {
            const active = preset.matrix.every(
              (val, idx) => val === matrix[idx],
            );
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setMatrix(preset.matrix)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-fd-primary/40 bg-fd-primary/15 text-fd-primary"
                    : "border-fd-border bg-fd-background text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            setMatrix([1, 1, 0, 1]);
            vectorTip.setPoint(DEFAULT_VECTOR);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-fd-border bg-fd-background px-2.5 py-1 text-xs font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
        >
          <RotateCcw className="size-3" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div
          data-fd-mafs=""
          className="overflow-hidden rounded-xl border border-fd-border"
        >
          <Mafs height={310} viewBox={{ x: [-4, 4], y: [-3.2, 3.2] }} zoom>
            <Coordinates.Cartesian />
            <Polygon
              points={unitSquare}
              color="var(--color-fd-primary)"
              fillOpacity={0.12}
              strokeOpacity={0.5}
            />
            <Vector tail={[0, 0]} tip={iHat} color="#10b981" opacity={0.85} />
            <Vector tail={[0, 0]} tip={jHat} color="#f59e0b" opacity={0.85} />
            <Vector
              tail={[0, 0]}
              tip={[vx, vy]}
              color="var(--color-fd-muted-foreground)"
              style="dashed"
            />
            <Vector
              tail={[0, 0]}
              tip={[tx, ty]}
              color="var(--color-fd-primary)"
            />
            {vectorTip.element}
          </Mafs>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl border border-fd-border bg-fd-background/70 p-3.5 text-xs">
          <div>
            <p className="mb-2 font-medium text-fd-foreground">Matrix A</p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { label: "a₁₁", idx: 0 },
                  { label: "a₁₂", idx: 1 },
                  { label: "a₂₁", idx: 2 },
                  { label: "a₂₂", idx: 3 },
                ] as const
              ).map(({ label, idx }) => (
                <label key={label} className="flex flex-col gap-1">
                  <span className="flex items-center justify-between font-mono text-[11px] text-fd-muted-foreground">
                    <span>{label}</span>
                    <span className="text-fd-foreground">
                      {matrix[idx].toFixed(2)}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={0.05}
                    value={matrix[idx]}
                    onChange={(e) => updateEntry(idx, Number(e.target.value))}
                    className="accent-fd-primary"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 border-t border-fd-border/70 pt-3 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">Input v:</span>
              <span className="text-fd-foreground">
                ({vx.toFixed(2)}, {vy.toFixed(2)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">Output Av:</span>
              <span className="font-semibold text-fd-primary">
                ({tx.toFixed(2)}, {ty.toFixed(2)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fd-muted-foreground">det(A):</span>
              <span
                className={
                  Math.abs(det) < 0.01
                    ? "font-semibold text-amber-500"
                    : "text-fd-foreground"
                }
              >
                {det.toFixed(2)}
                {Math.abs(det) < 0.01 ? " (singular)" : ""}
              </span>
            </div>
          </div>
        </div>
      </div>
    </InteractiveFrame>
  );
}
