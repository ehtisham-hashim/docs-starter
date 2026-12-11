import { lazy } from "react";
import { ClientOnly } from "./client-frame";

const LazyMatrixTransformDemo = lazy(
  () => import("./matrix-transform-demo-inner"),
);

const LazyDFASimulator = lazy(() => import("./dfa-simulator-inner"));

export function MatrixTransformDemo() {
  return (
    <ClientOnly fallbackHeight={400}>
      <LazyMatrixTransformDemo />
    </ClientOnly>
  );
}

export function DFASimulator({
  preset = "ends-01",
}: {
  preset?: "ends-01" | "even-ones";
}) {
  return (
    <ClientOnly fallbackHeight={420}>
      <LazyDFASimulator preset={preset} />
    </ClientOnly>
  );
}
