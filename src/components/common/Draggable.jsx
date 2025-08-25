import React, { useEffect, useRef } from "react";

export default function Draggable({ id, x, y, onMove, children, selected, onSelect }) {
  const ref = useRef(null);
  const pos = useRef({ dx: 0, dy: 0, dragging: false });

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const down = (e) => { onSelect?.(id); pos.current.dragging = true; const r = el.getBoundingClientRect(); pos.current.dx = e.clientX - r.left; pos.current.dy = e.clientY - r.top; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!pos.current.dragging) return; const p = el.parentElement.getBoundingClientRect(); let nx = e.clientX - p.left - pos.current.dx; let ny = e.clientY - p.top - pos.current.dy; nx = Math.max(0, Math.min(p.width - 40, nx)); ny = Math.max(0, Math.min(p.height - 40, ny)); onMove(nx, ny); };
    const up = (e) => { pos.current.dragging = false; try{ el.releasePointerCapture(e.pointerId);}catch{} };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [id, onMove, onSelect]);

  return (
    <div ref={ref} className={`absolute select-none ${selected ? "ring-2" : ""}`} style={{ left: x, top: y }} onDoubleClick={() => onSelect?.(id)}>
      {children}
    </div>
  );
}
