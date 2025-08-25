import React, { useMemo, useState } from "react";
import { useStore } from "../../state/usePersistentStore";
import Avatar from "../common/Avatar";
import { formatDuration } from "../../utils/dates";

export default function PassesView(){
  const { app, setApp } = useStore();
  const [filter, setFilter] = useState("open"); // open = requested + out
  const studentsById = useMemo(() => Object.fromEntries(app.roster.map(s=>[s.id,s])), [app.roster]);

  const updatePass = (id, fn) => setApp({ ...app, passes: app.passes.map(p=> p.id===id ? fn(p) : p) });
  const removePass = (id) => setApp({ ...app, passes: app.passes.filter(p=>p.id!==id) });

  const open = app.passes.filter(p=> ["requested","out"].includes(p.status));
  const history = app.passes.filter(p=> p.status === "returned");
  const list = filter === "open" ? open : history;

  return (
    <div className="p-4 rounded-2xl border bg-white">
      <div className="flex items-center gap-2 mb-3">
        <button className={`px-3 py-1.5 rounded-xl border ${filter==="open"?"bg-black text-white":"bg-white"}`} onClick={()=>setFilter("open")}>Open</button>
        <button className={`px-3 py-1.5 rounded-xl border ${filter==="history"?"bg-black text-white":"bg-white"}`} onClick={()=>setFilter("history")}>History</button>
        <div className="ml-auto text-sm text-neutral-500">Requested: {app.passes.filter(p=>p.status==="requested").length} · Out: {app.passes.filter(p=>p.status==="out").length}</div>
      </div>

      <div className="divide-y">
        {list.map(p => {
          const s = studentsById[p.studentId];
          const now = Date.now();
          const elapsed = (p.status === "out" && p.startAt) ? now - p.startAt : 0;
          const overdue = (p.status === "out") && elapsed > 10*60*1000;
          return (
            <div key={p.id} className="py-3 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full overflow-hidden border-2 ${overdue?"border-rose-500":"border"}`}><Avatar student={s} /></div>
              <div className="flex-1">
                <div className="font-medium">{s?.name || "Unknown"} <span className="text-xs text-neutral-500">({p.studentId})</span></div>
                <div className="text-xs text-neutral-500">Status: {p.status}{p.status === "out" && p.startAt ? ` · Time out: ${formatDuration(elapsed)}` : ""}</div>
                {p.alerted && <div className="text-xs text-rose-600">Over 10 minutes! Check on this student.</div>}
              </div>
              {p.status === "requested" && (
                <div className="flex gap-2">
                  <button className="px-2 py-1 rounded bg-black text-white" onClick={()=>updatePass(p.id, x=>({ ...x, status:"out", startAt: Date.now() }))}>Approve & Start</button>
                  <button className="px-2 py-1 rounded bg-neutral-100" onClick={()=>removePass(p.id)}>Dismiss</button>
                </div>
              )}
              {p.status === "out" && (
                <div className="flex gap-2">
                  <button className="px-2 py-1 rounded bg-emerald-600 text-white" onClick={()=>updatePass(p.id, x=>({ ...x, status:"returned", endAt: Date.now() }))}>Return</button>
                  <button className="px-2 py-1 rounded bg-neutral-100" onClick={()=>updatePass(p.id, x=>({ ...x, alerted:false }))}>Snooze Alert</button>
                </div>
              )}
              {p.status === "returned" && (
                <button className="px-2 py-1 rounded bg-neutral-100" onClick={()=>removePass(p.id)}>Delete</button>
              )}
            </div>
          );
        })}
      </div>
      {list.length===0 && <div className="text-sm text-neutral-500">No passes to show.</div>}
    </div>
  );
}
