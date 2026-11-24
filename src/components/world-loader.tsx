"use client";

import dynamic from "next/dynamic";

const WorldScene = dynamic(() => import("./world-scene"), {
  ssr: false,
  loading: () => <div className="world-loading"><span className="mono">Loading world</span></div>,
});

export default function WorldLoader() {
  return <WorldScene />;
}
