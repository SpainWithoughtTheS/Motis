import React, { useEffect, useState } from "react";
import ResizeHandle from "../common/ResizeHandle";

export default function TableRound({ w=100, h=100, label, onResize }){
  const [size, setSize] = useState({ w, h });
  useEffect(()=> onResize?.(size.w, size.h), [size]);
  const d = Math.max(size.w, size.h);
  return (
    <div className="relative" style={{ width: d, height: d }}>
      <div className="w-full h-full rounded-full bg-neutral-300 border" />
      <div className="absolute inset-x-0 -top-6 text-center text-xs text-neutral-600">{label}</div>
      <ResizeHandle size={{ w: d, h: d }} setSize={(s)=> setSize({ w: s.w, h: s.h })} />
    </div>
  );
}
