import React, { useState } from "react";
import { useStore } from "../../state/usePersistentStore";
import Avatar from "../common/Avatar";

export default function RosterManager(){
  const { app, setApp } = useStore();
  const [name, setName] = useState("");
  const [id, setId] = useState("");

  const add = (photo) => {
    if (!/^\d{6}$/.test(id)) return alert("Student ID must be 6 digits.");
    if (!name.trim()) return alert("Name required.");
    if (app.roster.some(s=>s.id===id)) return alert("That ID already exists.");
    const student = { id, name: name.trim(), present: false, ...(photo ? { photo } : {}) };
    setApp({ ...app, roster: [...app.roster, student] }); setName(""); setId("");
  };

  const changePhoto = (sid) => filePick((f)=> f && readFile(f, (data)=> setApp({ ...app, roster: app.roster.map(s=> s.id===sid ? { ...s, photo: data } : s) })));
  const remove = (sid) => {
    const roster = app.roster.filter(s=>s.id!==sid);
    const seatAssignments = Object.fromEntries(Object.entries(app.seatAssignments).filter(([_, st])=> st!==sid));
    setApp({ ...app, roster, seatAssignments });
  };
  const toggle = (sid) => setApp({ ...app, roster: app.roster.map(s=> s.id===sid ? { ...s, present: !s.present } : s) });

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="p-4 rounded-2xl border bg-white">
        <h3 className="font-semibold">Add Student</h3>
        <div className="mt-3 grid gap-2">
          <input className="px-3 py-2 rounded-xl border" placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="px-3 py-2 rounded-xl border" placeholder="6‑digit ID" value={id} maxLength={6} inputMode="numeric" onChange={(e)=>setId(e.target.value.replace(/[^0-9]/g, "").slice(0,6))} />
          <div className="flex gap-2">
            <button className="px-3 py-2 rounded-xl bg-black text-white" onClick={()=>add(null)}>Add</button>
            <label className="px-3 py-2 rounded-xl bg-neutral-100" style={{cursor:"pointer"}}>
              Add with Photo
              <input type="file" accept="image/*" className="hidden" onChange={(e)=> e.target.files?.[0] && readFile(e.target.files[0], (data)=> add(data))} />
            </label>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-2xl border bg-white">
        <h3 className="font-semibold mb-2">Roster ({app.roster.length})</h3>
        <div className="max-h-[420px] overflow-auto divide-y">
          {app.roster.map(s => (
            <div key={s.id} className="py-3 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full overflow-hidden border-2 ${s.present?"border-green-500":"border-rose-500"}`}>
                <Avatar student={s} />
              </div>
              <div className="flex-1">
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-neutral-500">ID: {s.id} · {s.present?"Present":"Absent"}</div>
              </div>
              <button className="px-2 py-1 rounded bg-neutral-100" onClick={()=>toggle(s.id)}>{s.present?"Mark Absent":"Mark Present"}</button>
              <button className="px-2 py-1 rounded bg-neutral-100" onClick={()=>changePhoto(s.id)}>Change Photo</button>
              <button className="px-2 py-1 rounded bg-rose-100" onClick={()=>remove(s.id)}>Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function filePick(cb){ const inp=document.createElement("input"); inp.type="file"; inp.accept="image/*"; inp.onchange=(e)=>cb(e.target.files?.[0]); inp.click(); }
function readFile(file, cb){ const r=new FileReader(); r.onload=()=>cb(r.result); r.readAsDataURL(file); }
