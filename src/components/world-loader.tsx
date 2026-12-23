"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const WorldScene = dynamic(() => import("./world-scene"), {
  ssr: false,
  loading: () => <div className="world-loading" />,
});

export default function WorldLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReady(!motion.matches && !!canvas.getContext("webgl2"));
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return ready ? <WorldScene/> : <div className="world-fallback"/>;
}
