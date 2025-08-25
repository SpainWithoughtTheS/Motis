import React, { useEffect, useRef } from "react";

export default function ResizeHandle({ size, setSize }) {
  const ref = useRef(null);
  const start = useRef({ x: 0, y: 0, w: size.w, h: size.h, dragging: false });

  useEffect(() => {
    const el = ref.current;
    const down = (e) => { start.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h, dragging: true }; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!start.current.dragging) return; const dx=e.clientX-start.current.x, dy=e.clientY-start.current.y; setSize({ w: Math.max(50,start.current.w+dx), h: Math.max(40,start.current.h+dy) }); };
    const up = (e) => { start.current.dragging = false; try{ el.releasePointerCapture(e.pointerId);}catch{} };
    el.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [size, setSize]);

  return <div ref={ref} className="absolute -bottom-2 -right-2 w-4 h-4 rounded bg-neutral-700" style={{ cursor: "nwse-resize" }} />;
}
