import React, { useMemo, useState } from "react";
import { useStore } from "../state/usePersistentStore";
import Avatar from "../components/common/Avatar";
import { formatDuration } from "../utils/dates";

export default function Student(){
  const { app, setApp } = useStore();
  const [idInput, setIdInput] = useState("");
  const [msg, setMsg] = useState("");
  const [activeId, setActiveId] = useState("");

  const doSignIn = () => {
    if (!/^\d{6}$/.test(idInput)) { setMsg("Please enter your 6‑digit student ID."); return; }
    const roster = app.roster.map(s=> s.id===idInput ? { ...s, present:true } : s);
    const found = roster.find(s=> s.id===idInput);
    if (found) { setApp({ ...app, roster }); setActiveId(idInput); setMsg(`Welcome, ${found.name.split(" ")[0]}! You are signed in.`); }
    else setMsg("ID not found. Ask your teacher to add you to the roster.");
    setIdInput("");
  };

  const openDashboard = () => { if (/^\d{6}$/.test(idInput)) { setActiveId(idInput); setMsg(""); setIdInput(""); } else setMsg("Enter your 6‑digit ID to open dashboard."); };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
      <div className="p-6 rounded-2xl border bg-white shadow-sm">
        <h1 className="text-2xl font-semibold">Student Kiosk</h1>
        <p className="text-neutral-600 mt-2">Use your 6‑digit FISD ID to sign in or open your dashboard.</p>
        <div className="mt-4 flex gap-2">
          <input value={idInput} onChange={(e)=> setIdInput(e.target.value.replace(/[^0-9]/g, "").slice(0,6))} placeholder="123456" className="w-full px-3 py-2 rounded-xl border" inputMode="numeric" maxLength={6} />
          <button className="px-4 py-2 rounded-xl bg-black text-white" onClick={doSignIn}>Sign In</button>
          <button className="px-4 py-2 rounded-xl bg-neutral-100" onClick={openDashboard}>Open Dashboard</button>
        </div>
        {msg && <div className="mt-3 text-sm">{msg}</div>}
      </div>
      <div className="p-6 rounded-2xl border bg-white shadow-sm">
        {activeId ? <StudentDashboard studentId={activeId} /> : <div className="text-neutral-500">Enter your ID and click <em>Open Dashboard</em>.</div>}
      </div>
    </main>
  );
}

function StudentDashboard({ studentId }){
  const { app, setApp } = useStore();
  const s = app.roster.find(x=>x.id===studentId);
  if (!s) return <div>Student not found.</div>;

  const absences = useMemo(()=> countAbsences(app, studentId), [app, studentId]);
  const activePass = app.passes.find(p=> p.studentId===studentId && ["requested","out"].includes(p.status));
  const elapsed = activePass && activePass.status === "out" && activePass.startAt ? Date.now() - activePass.startAt : 0;

  const togglePresence = () => setApp({ ...app, roster: app.roster.map(x=> x.id===studentId ? { ...x, present: !x.present } : x) });

  const requestPass = () => setApp({ ...app, passes: [{ id: `pass_${Date.now()}`, studentId, status: "requested", alerted:false }, ...app.passes] });

  const uploadPhoto = (file) => { if(!file) return; const r=new FileReader(); r.onload=()=> setApp({ ...app, roster: app.roster.map(x=> x.id===studentId ? { ...x, photo:r.result } : x) }); r.readAsDataURL(file); };

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className={`w-14 h-14 rounded-full overflow-hidden border-2 ${s.present?"border-green-500":"border-rose-500"}`}><Avatar student={s} /></div>
        <div>
          <div className="font-semibold">{s.name}</div>
          <div className="text-xs text-neutral-500">ID: {s.id}</div>
        </div>
        <div className="ml-auto flex gap-2">
          <button className={`px-3 py-1.5 rounded-xl ${s.present?"bg-neutral-100":"bg-emerald-600 text-white"}`} onClick={togglePresence}>{s.present?"Mark Absent":"Mark Present"}</button>
        </div>
      </div>

      <div className="mt-4 grid sm:grid-cols-3 gap-4">
        <div className="p-3 rounded-xl border bg-neutral-50">
          <div className="text-sm text-neutral-500">Attendance</div>
          <div className="text-lg font-semibold mt-1">{s.present ? <span className="text-emerald-600">Present</span> : <span className="text-rose-600">Absent</span>}</div>
          <div className="text-xs text-neutral-500 mt-1">Absences recorded: {absences}</div>
        </div>
        <div className="p-3 rounded-xl border bg-neutral-50">
          <div className="text-sm text-neutral-500">Hall Pass</div>
          {activePass ? (
            <div className="mt-1 text-sm">Status: <b>{activePass.status}</b>{activePass.status==="out"&&activePass.startAt? <div className="text-xs text-neutral-500 mt-1">Time out: {formatDuration(elapsed)}</div>:null}{activePass.alerted && <div className="text-xs text-rose-600 mt-1">Over 10 minutes — check in with teacher.</div>}</div>
          ) : (
            <button className="mt-2 px-3 py-1.5 rounded-xl bg-amber-500 text-white" onClick={requestPass}>Request Pass</button>
          )}
        </div>
        <div className="p-3 rounded-2xl border bg-neutral-50">
          <div className="text-sm text-neutral-500 mb-1">Photo</div>
          <label className="inline-block px-3 py-1.5 rounded-xl bg-black text-white" style={{cursor:"pointer"}}>
            Upload Photo
            <input type="file" accept="image/*" className="hidden" onChange={(e)=> uploadPhoto(e.target.files?.[0])} />
          </label>
        </div>
      </div>
    </div>
  );
}

function countAbsences(app, studentId){
  return Object.values(app.attendanceHistory || {}).reduce((acc, sheet) => {
    const r = sheet.roster?.find(x=>x.id===studentId); if (r && !r.present) acc += 1; return acc;
  }, 0);
}
