import React, {useState} from "react";
import userApi from "../../api/userApi";

export default function UserForm(){
  const [form,setForm] = useState({name:"",email:""});
  const [saving,setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try{ await userApi.create(form); setForm({name:"",email:""}); alert("User added"); }
    catch(e){console.error(e)}
    setSaving(false);
  }

  return (
    <div className="container" style={{maxWidth:700}}>
      <div className="card">
        <h2 style={{color:"var(--primary)"}}>Add User</h2>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="field"><label>Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
          <div className="field"><label>Email</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></div>
          <div style={{display:"flex",gap:8}}><button className="btn" type="submit" disabled={saving}>{saving ? "Saving..." : "Add user"}</button></div>
        </form>
      </div>
    </div>
  )
}
