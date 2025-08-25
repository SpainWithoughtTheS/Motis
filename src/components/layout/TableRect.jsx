import React, { useEffect, useState } from "react";
import ResizeHandle from "../common/ResizeHandle";

export default function TableRect({ w=160, h=70, label, onResize }){
  const [size, setSize] = useState({ w, h });
  useEffect(()=> onResize?.(size.w, size.h), [size]);
  return (
    <div className="relative" style={{ width: size.w, height: size.h }}>
      <div className="w-full h-full rounded-xl bg-neutral-300 border" />
      <div className="absolute inset-x-0 -top-6 text-center text-xs text-neutral-600">{label}</div>
      <ResizeHandle size={size} setSize={setSize} />
    </div>
  );
}
