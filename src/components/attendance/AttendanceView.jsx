import React from "react";
import { useStore } from "../../state/usePersistentStore";
import Avatar from "../common/Avatar";
import { todayLocalISO } from "../../utils/dates";
import { ExportButton, ImportButton } from "../io/ExportImport";

export default function AttendanceView(){
  const { app, setApp } = useStore();
  const present = app.roster.filter(s=>s.present);
  const absent = app.roster.filter(s=>!s.present);

  const reset = () => { if(!confirm("Mark everyone absent?")) return; setApp({ ...app, roster: app.roster.map(s=>({ ...s, present:false })) }); };

  const saveToday = () => {
    const date = todayLocalISO();
    const snapshot = app.roster.map(({id,name,present})=>({id,name,present}));
    const attendanceHistory = { ...(app.attendanceHistory||{}), [date]: { savedAt: Date.now(), roster: snapshot } };
    setApp({ ...app, attendanceHistory });
    alert(`Saved attendance for ${date}.`);
  };
  const saved = app.attendanceHistory?.[todayLocalISO()]?.savedAt;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-4 rounded-2xl border bg-white">
        <h3 className="font-semibold">Present ({present.length})</h3>
        <List students={present} />
      </div>
      <div className="p-4 rounded-2xl border bg-white">
        <h3 className="font-semibold">Absent ({absent.length})</h3>
        <List students={absent} />
      </div>
      <div className="md:col-span-2 flex flex-wrap gap-2 items-center">
        <button className="px-3 py-2 rounded-xl bg-neutral-100" onClick={reset}>Reset for New Period</button>
        <ExportButton app={app} />
        <ImportButton />
        <button className="ml-auto px-3 py-2 rounded-xl bg-black text-white" onClick={saveToday}>Save Today's Sheet</button>
        <div className="text-xs text-neutral-500">{saved ? `Saved: ${new Date(saved).toLocaleString()}` : "Not saved yet"}</div>
      </div>
    </div>
  );
}

function List({ students }){
  if (students.length===0) return <div className="text-sm text-neutral-500 mt-2">None</div>;
  return (
    <div className="mt-2 divide-y">
      {students.map(s => (
        <div key={s.id} className="py-2 flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full overflow-hidden border-2 ${s.present?"border-green-500":"border-rose-500"}`}>
            <Avatar student={s} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">{s.name}</div>
            <div className="text-xs text-neutral-500">{s.id}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
