import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../state/usePersistentStore";

export default function TeacherLogin(){
  const { app, setApp } = useStore();
  const [pw, setPw] = useState("");
  const [npw, setNpw] = useState("");
  const [step, setStep] = useState(app.teacherPassword ? "login" : "create");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const doLogin = () => { if (pw === app.teacherPassword) nav("/teacher"); else setMsg("Incorrect password."); };
  const doCreate = () => { if (npw.length<4) { setMsg("Pick a password at least 4 characters."); return; } setApp({ ...app, teacherPassword: npw }); setMsg("Password set! Use it to log in."); setStep("login"); };

  return (
    <main className="max-w-md mx-auto px-4 py-10">
      <div className="p-6 rounded-2xl border bg-white shadow-sm">
        <h1 className="text-2xl font-semibold">Teacher Portal</h1>
        <p className="text-neutral-600 mt-2">{step === "login" ? "Enter your password." : "Create a password for this device."}</p>
        {step === "login" ? (
          <div className="mt-4 flex gap-2">
            <input type="password" className="w-full px-3 py-2 rounded-xl border" value={pw} onChange={(e)=>setPw(e.target.value)} />
            <button className="px-4 py-2 rounded-xl bg-black text-white" onClick={doLogin}>Log in</button>
          </div>
        ) : (
          <div className="mt-4 flex gap-2">
            <input type="password" className="w-full px-3 py-2 rounded-xl border" value={npw} onChange={(e)=>setNpw(e.target.value)} placeholder="New password" />
            <button className="px-4 py-2 rounded-xl bg-black text-white" onClick={doCreate}>Save</button>
          </div>
        )}
        {msg && <div className="mt-3 text-sm">{msg}</div>}
      </div>
    </main>
  );
}
