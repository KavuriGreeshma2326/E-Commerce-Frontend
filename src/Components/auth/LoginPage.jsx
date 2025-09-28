import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";

export default function LoginPage(){
  const [form,setForm] = useState({email:"",password:""});
  const [loading,setLoading] = useState(false);
  const [err,setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try{
      await authService.login(form);
      setLoading(false);
      nav("/dashboard");
    }catch(error){
      setErr(error.message || "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{maxWidth:720}}>
      <div className="card" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <div style={{padding:18}}>
          <h2 style={{color:"var(--primary)"}}>Welcome back</h2>
          <p className="small-muted">Sign in to manage your store</p>
          <form onSubmit={submit} style={{marginTop:12}}>
            <div className="field">
              <label>Email</label>
              <input className="input" type="email" value={form.email} required onChange={e=>setForm({...form,email:e.target.value})} />
            </div>
            <div className="field">
              <label>Password</label>
              <input className="input" type="password" value={form.password} required onChange={e=>setForm({...form,password:e.target.value})} />
            </div>
            {err && <div style={{color:"crimson",marginBottom:8}}>{err}</div>}
            <button className="btn" type="submit" disabled={loading}>{loading ? "Signing..." : "Sign In"}</button>
          </form>
        </div>
        <div style={{background:"linear-gradient(180deg,var(--accent), #fff)",borderRadius:10,padding:18,display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <h3 style={{color:"var(--primary)"}}>New here?</h3>
          <p className="small-muted">Create an account to access dashboard & product management.</p>
          <div style={{marginTop:8}}>
            <a href="/signup" className="btn ghost">Create account</a>
          </div>
        </div>
      </div>
    </div>
  );
}
