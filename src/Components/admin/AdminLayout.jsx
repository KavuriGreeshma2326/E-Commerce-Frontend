import React from "react";
import Sidebar from "../common/Sidebar";

export default function AdminLayout({children}){
  return (
    <div className="container" style={{display:"grid",gridTemplateColumns:"260px 1fr",gap:"1rem"}}>
      <aside className="sidebar card">
        <Sidebar />
      </aside>
      <main>
        {children}
      </main>
    </div>
  );
}
