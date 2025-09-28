import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage(){
  return (
    <div className="container">
      <div className="card" style={{textAlign:"center",padding:"2.2rem"}}>
        <h2 style={{color:"var(--primary)"}}>404 — Page Not Found</h2>
        <p className="small-muted">The page you were looking for doesn't exist or has been moved.</p>
        <div style={{marginTop:16}}>
          <Link to="/" className="btn">Go Home</Link>
        </div>
      </div>
    </div>
  );
}
