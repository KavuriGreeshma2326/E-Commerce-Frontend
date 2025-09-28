import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar(){
  return (
    <div>
      <h3 style={{color:"var(--primary)",marginBottom:8}}>Admin</h3>
      <nav style={{display:"flex",flexDirection:"column",gap:6}}>
        <Link to="/dashboard">Overview</Link>
        <Link to="/products">Products</Link>
        <Link to="/products/add">Add Product</Link>
        <Link to="/users">Users</Link>
        <Link to="/"><small className="small-muted">View storefront →</small></Link>
      </nav>
      <div style={{marginTop:14}}>
        <div className="kpi card" style={{flexDirection:"column",alignItems:"flex-start"}}>
          <div className="num" style={{color:"var(--primary)"}}>1.2k</div>
          <div className="small-muted">Visitors today</div>
        </div>
      </div>
    </div>
  )
}
