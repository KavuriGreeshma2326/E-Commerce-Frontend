import React, {useState, useEffect} from "react";
import AdminLayout from "../admin/AdminLayout";
import productService from "../../services/productService";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateProduct(){
  const { id } = useParams();
  const [form,setForm] = useState({title:"",price:"",description:"",imageUrl:""});
  const [loading,setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(()=>{
    let mounted = true;
    (async()=> {
      try{
        const res = await productService.getById(id);
        if(mounted) setForm(res);
      }catch(e){}
    })();
    return ()=> mounted = false;
  },[id]);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try{
      await productService.update(id, form);
      setLoading(false);
      nav("/products");
    }catch(err){ setLoading(false); console.error(err)}
  };

  return (
    <AdminLayout>
      <div className="card">
        <h2 style={{color:"var(--primary)"}}>Update Product</h2>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="row">
            <div className="field"><label>Title</label><input className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
            <div className="field"><label>Price</label><input className="input" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} /></div>
          </div>
          <div className="field"><label>Image URL</label><input className="input" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} /></div>
          <div className="field"><label>Description</label><textarea className="input" rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn" type="submit">{loading ? "Updating..." : "Update"}</button>
            <button type="button" className="btn secondary" onClick={()=>nav("/products")}>Cancel</button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
