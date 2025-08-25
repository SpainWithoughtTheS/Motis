import React, { useMemo, useState } from "react";
import { useStore } from "../../state/usePersistentStore";
import { todayLocalISO } from "../../utils/dates";

export default function HistoryView(){
  const { app, setApp } = useStore();
  const [date, setDate] = useState(()=>todayLocalISO());
  const sheet = app.attendanceHistory?.[date];
  const dates = Object.keys(app.attendanceHistory || {}).sort();

  const exportSheet = () => {
    if (!sheet) return alert("No sheet for selected date.");
    const blob = new Blob([JSON.stringify({ date, ...sheet }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = `attendance_${date}.json`; a.click(); URL.revokeObjectURL(url);
  };
  const deleteSheet = () => {
    if (!sheet) return; if (!confirm(`Delete saved sheet for ${date}?`)) return;
    const h = { ...(app.attendanceHistory || {}) }; delete h[date]; setApp({ ...app, attendanceHistory: h });
  };

  const counts = useMemo(()=>{
    if(!sheet) return { present:0, absent:0 };
    const present = sheet.roster.filter(r=>r.present).length; return { present, absent: sheet.roster.length - present };
  }, [sheet]);

  return (
    <div className="p-4 rounded-2xl border bg-white">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div>
          <div className="text-sm text-neutral-500">Select date</div>
          <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} className="px-3 py-1.5 rounded-xl border" />
        </div>
        {dates.length>0 && <div className="text-xs text-neutral-500">Saved: {dates.join(", ")}</div>}
        <div className="ml-auto flex gap-2">
          <button className="px-3 py-1.5 rounded-xl bg-neutral-100" onClick={exportSheet}>Export Sheet</button>
          <button className="px-3 py-1.5 rounded-xl bg-rose-100" onClick={deleteSheet}>Delete Sheet</button>
        </div>
      </div>

      {!sheet ? (
        <div className="text-sm text-neutral-500">No attendance sheet saved for this date.</div>
      ) : (
        <div>
          <div className="text-sm text-neutral-500 mb-2">Saved: {new Date(sheet.savedAt).toLocaleString()}</div>
          <div className="mb-3 text-sm">Present: <b>{counts.present}</b> · Absent: <b>{counts.absent}</b> · Total: <b>{sheet.roster.length}</b></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold">Present</h4>
              <div className="mt-2 divide-y">
                {sheet.roster.filter(r=>r.present).map(r=> (
                  <div key={r.id} className="py-2 text-sm">{r.name} <span className="text-xs text-neutral-500">({r.id})</span></div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold">Absent</h4>
              <div className="mt-2 divide-y">
                {sheet.roster.filter(r=>!r.present).map(r=> (
                  <div key={r.id} className="py-2 text-sm">{r.name} <span className="text-xs text-neutral-500">({r.id})</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
