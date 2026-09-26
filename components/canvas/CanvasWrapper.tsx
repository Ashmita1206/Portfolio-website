"use client";

import dynamic from "next/dynamic";

// Dynamically import NeuralTopology with ssr: false to prevent initial JS bundle bloat
const NeuralTopology = dynamic(() => import("./NeuralTopology"), {
  ssr: false,
});

export default function CanvasWrapper({ className = "" }: { className?: string }) {
  return <NeuralTopology className={className} />;
}