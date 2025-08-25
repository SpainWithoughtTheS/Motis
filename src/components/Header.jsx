import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <a href="/home" className="font-bold text-xl">ClassPresence</a>
        <nav className="ml-auto flex gap-2">
          <a className="px-3 py-1.5 rounded-xl bg-neutral-100" href="/student">Student</a>
          <a className="px-3 py-1.5 rounded-xl bg-black text-white" href="/teacher/login">Teacher Portal</a>
        </nav>
      </div>
    </header>
  );
}
