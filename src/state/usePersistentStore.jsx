import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "attendanceApp_v2";
const StoreCtx = createContext(null);

const DEMO_STUDENTS = [
  { id: "102345", name: "Alex Kim", present: false },
  { id: "113579", name: "Jordan Lee", present: false },
  { id: "128904", name: "Priya Patel", present: false },
  { id: "140267", name: "Diego Ramirez", present: false },
  { id: "152468", name: "Taylor Smith", present: false },
];

function uid(prefix = "id") { return `${prefix}_${Math.random().toString(36).slice(2, 9)}`; }

const DEMO_LAYOUT = [
  { id: uid("seat"), type: "seat", x: 40, y: 60, label: "A1" },
  { id: uid("seat"), type: "seat", x: 120, y: 60, label: "A2" },
  { id: uid("tableR"), type: "table-rect", x: 240, y: 80, w: 140, h: 60, label: "Demo Table" },
  { id: uid("tableC"), type: "table-round", x: 440, y: 120, w: 90, h: 90, label: "Round" },
];

function loadState() { try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; } }
function saveState(state) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

export function StoreProvider({ children }) {
  const [app, setApp] = useState(() => loadState() ?? ({
    teacherPassword: "",
    roster: DEMO_STUDENTS,
    layout: DEMO_LAYOUT,
    seatAssignments: {},
    passes: [],
    attendanceHistory: {}, // dateISO -> { savedAt, roster: [{id,name,present}] }
  }));

  // Pass alert loop
  useEffect(() => {
    const t = setInterval(() => {
      const now = Date.now();
      let changed = false;
      const newPasses = app.passes.map((p) => {
        if (p.status === "out" && p.startAt && !p.alerted && now - p.startAt > 10*60*1000) {
          changed = true; return { ...p, alerted: true };
        }
        return p;
      });
      if (changed) setApp({ ...app, passes: newPasses });
    }, 20000);
    return () => clearInterval(t);
  }, [app]);

  useEffect(() => { saveState(app); }, [app]);

  const api = useMemo(() => ({ app, setApp, uid }), [app]);
  return <StoreCtx.Provider value={api}>{children}</StoreCtx.Provider>;
}

export function useStore() { return useContext(StoreCtx); }
