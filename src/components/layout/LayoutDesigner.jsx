import React, { useRef, useState } from "react";
import { useStore } from "../../state/usePersistentStore";
import Draggable from "../common/Draggable";
import Seat from "./Seat";
import TableRect from "./TableRect";
import TableRound from "./TableRound";

export default function LayoutDesigner(){
  const { app, setApp, uid } = useStore();
  const stageRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);

  const addSeat = () => {
    const rect = stageRef.current?.getBoundingClientRect();
    const x = rect ? Math.max(10, Math.min(rect.width - 70, 20 + Math.random() * (rect.width - 100))) : 40;
    const y = rect ? Math.max(10, Math.min(rect.height - 70, 20 + Math.random() * (rect.height - 100))) : 40;
    const seat = { id: uid("seat"), type: "seat", x, y, label: nextLabel(app.layout) };
    setApp({ ...app, layout: [...app.layout, seat] });
  };
  const addTableRect = () => setApp({ ...app, layout: [...app.layout, { id: uid("tr"), type: "table-rect", x: 60, y: 120, w: 160, h: 70, label: "Table" }] });
  const addTableRound = () => setApp({ ...app, layout: [...app.layout, { id: uid("tc"), type: "table-round", x: 120, y: 200, w: 100, h: 100, label: "Round" }] });

  const removeSelected = () => {
    if (!selectedId) return;
    const layout = app.layout.filter(b => b.id !== selectedId);
    const seatAssignments = { ...app.seatAssignments }; delete seatAssignments[selectedId];
    setApp({ ...app, layout, seatAssignments }); setSelectedId(null);
  };
  const clearAll = () => { if (!confirm("Clear entire layout?")) return; setApp({ ...app, layout: [], seatAssignments: {} }); };

  const assignStudentToSeat = (seatId, studentId) => setApp({ ...app, seatAssignments: { ...app.seatAssignments, [seatId]: studentId } });
  const assignedStudent = (seatId) => app.roster.find(s => s.id === app.seatAssignments[seatId]);

  const onResize = (id, w, h) => setApp({ ...app, layout: app.layout.map(b => b.id===id ? { ...b, w, h } : b) });
  const onMove = (id, x, y) => setApp({ ...app, layout: app.layout.map(b => b.id===id ? { ...b, x, y } : b) });

  const onSeatDropPhoto = (seatId, dataUrl) => {
    const studentId = app.seatAssignments[seatId];
    if (studentId) {
      const roster = app.roster.map(s => s.id===studentId ? { ...s, photo: dataUrl } : s);
      setApp({ ...app, roster });
    } else {
      const sid = prompt("No student assigned. Enter 6‑digit ID:");
      if (/^\d{6}$/.test(sid) && app.roster.some(s=>s.id===sid)) {
        const roster = app.roster.map(s => s.id===sid ? { ...s, photo: dataUrl } : s);
        setApp({ ...app, seatAssignments: { ...app.seatAssignments, [seatId]: sid }, roster });
      } else alert("Invalid or unknown ID. Assign the seat first, then drop the photo.");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        <button onClick={addSeat} className="px-3 py-1.5 rounded-xl border bg-white">Add Seat</button>
        <button onClick={addTableRect} className="px-3 py-1.5 rounded-xl border bg-white">Add Table (Rect)</button>
        <button onClick={addTableRound} className="px-3 py-1.5 rounded-xl border bg-white">Add Table (Round)</button>
        <button onClick={removeSelected} className="px-3 py-1.5 rounded-xl border bg-white" disabled={!selectedId}>Delete Selected</button>
        <button onClick={clearAll} className="px-3 py-1.5 rounded-xl border bg-white">Clear Layout</button>
      </div>

      <div ref={stageRef} className="relative w-full h-[520px] rounded-2xl border" style={{ backgroundImage:"radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)", backgroundSize:"16px 16px", overflow:"hidden" }}>
        {app.layout.map(b => (
          <Draggable key={b.id} id={b.id} selected={selectedId===b.id} onSelect={setSelectedId} x={b.x} y={b.y} onMove={(x,y)=>onMove(b.id,x,y)}>
            {b.type === "seat" ? (
              <Seat
                label={b.label}
                student={assignedStudent(b.id)}
                present={assignedStudent(b.id)?.present}
                onAssign={(sid)=>assignStudentToSeat(b.id, sid)}
                onDropPhoto={(dataUrl)=>onSeatDropPhoto(b.id, dataUrl)}
              />
            ) : b.type === "table-rect" ? (
              <TableRect w={b.w ?? 160} h={b.h ?? 70} label={b.label} onResize={(w,h)=>onResize(b.id,w,h)} />
            ) : (
              <TableRound w={b.w ?? 100} h={b.h ?? 100} label={b.label} onResize={(w,h)=>onResize(b.id,w,h)} />
            )}
          </Draggable>
        ))}
      </div>

      <div className="mt-4 text-sm text-neutral-500">Tip: drag seats/tables; <b>drop a photo onto a seat</b> to set the student picture.</div>
    </div>
  );
}

function nextLabel(layout){
  const seats = layout.filter(b=>b.type==="seat"); const n = seats.length + 1;
  const row = String.fromCharCode(64 + Math.ceil(n/8)); const col = ((n-1)%8)+1; return `${row}${col}`;
}
