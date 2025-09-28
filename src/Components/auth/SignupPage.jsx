import React, {useState} from "react";
import authService from "../../services/authService";
import { useNavigate } from "react-router-dom";

export default function SignupPage(){
  const [form,setForm] = useState({name:"",email:"",password:""});
  const [loading,setLoading] = useState(false);
  const [err,setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try{
      await authService.signup(form);
      setLoading(false);
      nav("/dashboard");
    }catch(error){
      setLoading(false); setErr(error.message || "Sign up failed");
    }
  }

  return (
    <div className="container" style={{maxWidth:720}}>
      <div className="card">
        <h2 style={{color:"var(--primary)"}}>Create account</h2>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="field">
            <label>Name</label>
            <input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          </div>
          <div className="field">
            <label>Email</label>
            <input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
          </div>
          {err && <div style={{color:"crimson"}}>{err}</div>}
          <div style={{marginTop:8}}><button className="btn" type="submit">{loading ? "Creating..." : "Sign up"}</button></div>
        </form>
      </div>
    </div>
  )
}
