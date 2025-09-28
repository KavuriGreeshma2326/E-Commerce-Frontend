import React, {useEffect, useState} from "react";
import { Link } from "react-router-dom";
import productService from "../../services/productService";
import LoadingSpinner from "../common/LoadingSpinner";

export default function ProductList(){
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    let cancelled=false;
    (async ()=>{
      try {
        const data = await productService.list();
        if(!cancelled) setProducts(data);
      } catch(e) {
        console.error(e);
      } finally { if(!cancelled) setLoading(false) }
    })();
    return ()=> cancelled=true;
  },[]);

  const remove = async (id) => {
    if(!confirm("Delete product?")) return;
    try {
      await productService.remove(id);
      setProducts(prev=>prev.filter(p=>p.id !== id));
    }catch(e){console.error(e)}
  };

  if(loading) return <div className="container card" style={{textAlign:"center"}}><LoadingSpinner /></div>

  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <h2 style={{color:"var(--primary)"}}>Products</h2>
        <Link to="/products/add" className="btn">Add Product</Link>
      </div>

      <div className="grid grid-cols-3">
        {products.map(p=>(
          <div key={p.id} className="card product-tile">
            <img src={p.imageUrl || `https://picsum.photos/400/300?random=${p.id}`} alt={p.title} />
            <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700}}>{p.title}</div>
                <div className="small-muted">{p.price}</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,width:"100%",justifyContent:"space-between"}}>
              <Link to={`/products/update/${p.id}`} className="btn ghost">Edit</Link>
              <button className="btn secondary" onClick={()=>remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
