import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const main = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsHover) return;
    setEnabled(true);

    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (main.current) main.current.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest("button, a, [data-magnet]"));
    };
    const tick = () => {
      tx += (mx - tx) * 0.15;
      ty += (my - ty) * 0.15;
      if (trail.current) trail.current.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={main} className={`hi-cursor-main${hover ? " hi-cursor-hover" : ""}`} />
      <div ref={trail} className="hi-cursor-trail" />
    </>
  );
}