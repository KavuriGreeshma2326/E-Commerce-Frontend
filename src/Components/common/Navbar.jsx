import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar(){
  const [open,setOpen] = useState(false);
  return (
    <header className="navbar" role="navigation">
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div className="brand">
          <div className="mark">E</div>
          <div>
            <div style={{fontSize:14}}>E-Commerce</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.85)"}}>Beautiful storefront</div>
          </div>
        </div>
      </div>

      <nav>
        <button className="hamburger" onClick={()=>setOpen(!open)} aria-label="menu">☰</button>
        <div className="nav-links" style={{display: open ? "flex" : undefined}}>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/users">Users</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>
    </header>
  )
}
