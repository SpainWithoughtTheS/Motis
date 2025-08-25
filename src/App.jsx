import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import { StoreProvider } from "./state/usePersistentStore";
import Student from "./pages/Student";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherDashboard from "./pages/TeacherDashboard";

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-neutral-50 text-neutral-900">
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Landing />} />
          <Route path="/student" element={<Student />} />
          <Route path="/teacher/login" element={<TeacherLogin />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </StoreProvider>
  );
}

function Landing() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-2 gap-6">
      <section className="p-6 rounded-2xl border bg-white shadow-sm">
        <h2 className="text-2xl font-semibold">For Students</h2>
        <p className="text-neutral-600 mt-2">Sign in with your 6‑digit ID, request a hall pass, and view your dashboard.</p>
        <a className="inline-block mt-4 px-4 py-2 rounded-xl bg-black text-white" href="/student">Open Student</a>
      </section>
      <section className="p-6 rounded-2xl border bg-white shadow-sm">
        <h2 className="text-2xl font-semibold">For Teachers</h2>
        <p className="text-neutral-600 mt-2">Design layout, manage roster, track attendance, view history, monitor passes.</p>
        <a className="inline-block mt-4 px-4 py-2 rounded-xl bg-black text-white" href="/teacher/login">Go to Teacher Portal</a>
      </section>
    </main>
  );
}
