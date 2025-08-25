import React from "react";

export function ExportButton({ app }){
  const onExport = () => {
    const blob = new Blob([JSON.stringify(app, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = `classpresence_${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url);
  };
  return <button className="px-3 py-2 rounded-xl bg-black text-white" onClick={onExport}>Export JSON</button>;
}

export function ImportButton(){
  const onImport = (file) => {
    const r=new FileReader(); r.onload=()=>{ try{ const data=JSON.parse(r.result); if(!data||typeof data!=="object") throw new Error(); localStorage.setItem("attendanceApp_v2", JSON.stringify(data)); window.location.reload(); }catch{ alert("Invalid JSON file."); } }; r.readAsText(file);
  };
  return (
    <label className="px-3 py-2 rounded-xl bg-neutral-100" style={{cursor:"pointer"}}>
      Import JSON
      <input type="file" accept="application/json" className="hidden" onChange={(e)=> e.target.files?.[0] && onImport(e.target.files[0])} />
    </label>
  );
}
