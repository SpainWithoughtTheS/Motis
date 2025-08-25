import React, { useState } from "react";
import Avatar from "../common/Avatar";

export default function Seat({ label, student, present, onAssign, onDropPhoto }) {
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState(false);

  const onDrop = (e) => {
    e.preventDefault(); setOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader(); reader.onload = () => onDropPhoto?.(reader.result); reader.readAsDataURL(file);
  };

  return (
    <div className="w-[64px]">
      <div className="mx-auto w-10 h-2 rounded-t-xl bg-neutral-400" />
      <div
        className={`relative mx-auto w-16 h-12 rounded-xl bg-neutral-200 border ${present ? "border-green-500" : student ? "border-rose-500" : "border"}`}
        onDragOver={(e)=>{e.preventDefault(); setOver(true);}}
        onDragLeave={()=>setOver(false)}
        onDrop={onDrop}
        title="Drop a student photo here"
      >
        <button
          onClick={() => setOpen(!open)}
          title={student ? `${student.name} (${student.id})` : "Assign student"}
          className={`absolute -top-4 -right-4 w-10 h-10 rounded-full overflow-hidden border-2 ${present?"border-green-500":student?"border-rose-500":"border"} bg-white shadow`}
        >
          <Avatar student={student} />
        </button>
        {over && <div className="absolute inset-0 rounded-xl bg-black/10 text-[10px] grid place-items-center">Drop photo</div>}
      </div>
      <div className="text-center text-xs text-neutral-600 mt-1">{label}</div>
      {open && <AssignPopover onClose={()=>setOpen(false)} onAssign={onAssign} />}
    </div>
  );
}

function AssignPopover({ onClose, onAssign }){
  const [val, setVal] = useState("");
  return (
    <div className="absolute z-10 mt-2 p-3 rounded-xl border bg-white shadow">
      <div className="text-sm mb-2">Assign by ID (6‑digits)</div>
      <div className="flex gap-2">
        <input value={val} onChange={(e)=>setVal(e.target.value.replace(/[^0-9]/g, "").slice(0,6))} className="px-2 py-1 rounded border" placeholder="123456" maxLength={6} />
        <button className="px-3 py-1 rounded bg-black text-white" onClick={()=>{ if(/^\d{6}$/.test(val)){ onAssign(val); onClose(); } }}>Assign</button>
        <button className="px-3 py-1 rounded bg-neutral-100" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
