import React, {useState} from "react";
import AdminLayout from "../admin/AdminLayout";
import productService from "../../services/productService";
import { useNavigate } from "react-router-dom";

export default function AddProduct(){
  const [form,setForm] = useState({title:"",price:"",description:"",imageUrl:""});
  const [loading,setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try{
      await productService.create(form);
      setLoading(false);
      nav("/products");
    }catch(err){
      console.error(err); setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="card">
        <h2 style={{color:"var(--primary)"}}>Add Product</h2>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="row">
            <div className="field">
              <label>Title</label>
              <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="input" required />
            </div>
            <div className="field">
              <label>Price</label>
              <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="input" required />
            </div>
          </div>
          <div className="field">
            <label>Image URL</label>
            <input value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} className="input" />
          </div>
          <div className="field">
            <label>Description</label>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="input" rows="4"></textarea>
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn" type="submit" disabled={loading}>{loading ? "Saving..." : "Save Product"}</button>
            <button type="button" className="btn secondary" onClick={()=>nav("/products")}>Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
