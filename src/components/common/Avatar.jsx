import React from "react";

export default function Avatar({ student }) {
  if (!student) return <div className="w-full h-full flex items-center justify-center text-xs text-neutral-500">+</div>;
  if (student.photo) return <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />;
  const initials = (student.name || "?").split(" ").map(s=>s[0]).slice(0,2).join("").toUpperCase();
  return <div className="w-full h-full flex items-center justify-center text-sm font-medium bg-neutral-100">{initials}</div>;
}
