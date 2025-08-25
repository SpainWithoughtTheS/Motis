import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../state/usePersistentStore";
import LayoutDesigner from "../components/layout/LayoutDesigner";
import RosterManager from "../components/roster/RosterManager";
import AttendanceView from "../components/attendance/AttendanceView";
import HistoryView from "../components/history/HistoryView";
import PassesView from "../components/passes/PassesView";

export default function TeacherDashboard(){
  const { app } = useStore();
  const [tab, setTab] = useState("layout");
  const nav = useNavigate();
  const present = app.roster.filter(s=>s.present);
  const overdue = app.passes.filter(p=> p.status === "out" && p.alerted);

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      {overdue.length>0 && (
        <div className="mb-4 p-3 rounded-2xl bg-rose-100" style={{border:"1px solid #fecaca", color:"#7f1d1d"}}>
          <b>Overdue passes:</b> {overdue.length}. Please check the Passes tab.
        </div>
      )}

      <div className="flex items-center gap-2 mb-4">
        <Tab active={tab==="layout"} onClick={()=>setTab("layout")}>Layout</Tab>
        <Tab active={tab==="roster"} onClick={()=>setTab("roster")}>Roster</Tab>
        <Tab active={tab==="attendance"} onClick={()=>setTab("attendance")}>Attendance</Tab>
        <Tab active={tab==="history"} onClick={()=>setTab("history")}>History</Tab>
        <Tab active={tab==="passes"} onClick={()=>setTab("passes")}>Passes</Tab>
        <button className="ml-auto px-3 py-1.5 rounded-xl border" onClick={()=> nav("/teacher/login")}>Log out</button>
        <div className="text-sm text-neutral-500">Present: {present.length} / {app.roster.length}</div>
      </div>

      {tab==="layout" && <LayoutDesigner />}
      {tab==="roster" && <RosterManager />}
      {tab==="attendance" && <AttendanceView />}
      {tab==="history" && <HistoryView />}
      {tab==="passes" && <PassesView />}
    </main>
  );
}

function Tab({ active, children, onClick }){
  return <button onClick={onClick} className={`px-3 py-1.5 rounded-xl border ${active?"bg-black text-white":"bg-white"}`}>{children}</button>;
}
