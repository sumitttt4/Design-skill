"use client";
import { useEffect, useState } from "react";
import { Dithering, MeshGradient } from "@paper-design/shaders-react";
// Shaders take literal colors, so they follow the theme and motion
// preference from the document instead of CSS variables.
export function useScene() {
  const [dark, setDark] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.dataset.theme === "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributeFilter: ["data-theme"] });
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  return { dark, still };
}
const fill = { width: "100%", height: "100%" };
// Closing panel: one cobalt hue over ink, in both themes.
export function CtaShader() {
  const { still } = useScene();
  return (
    <Dithering
      className="shader"
      style={fill}
      colorBack="#0b1330"
      colorFront="#3f63e6"
      shape="warp"
      type="4x4"
      size={2}
      scale={1.1}
      speed={still ? 0 : 0.25}
    />
  );
}
// A configurable mesh field for example pages with their own palettes.
export function Mesh({
  colors,
  distortion = 0.8,
  swirl = 0.4,
  grain = 0.06,
}: {
  colors: string[];
  distortion?: number;
  swirl?: number;
  grain?: number;
}) {
  const { still } = useScene();
  return (
    <MeshGradient
      className="shader"
      style={fill}
      colors={colors}
      distortion={distortion}
      swirl={swirl}
      grainOverlay={grain}
      speed={still ? 0 : 0.18}
    />
  );
}
