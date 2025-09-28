import React from "react";
import AdminLayout from "./AdminLayout";

export default function Dashboard(){
  return (
    <AdminLayout>
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <h2 style={{color:"var(--primary)"}}>Dashboard</h2>
            <p className="small-muted">Quick overview</p>
          </div>
        </div>

        <div className="grid grid-cols-3" style={{marginTop:12}}>
          <div className="card kpi">
            <div>
              <div className="num">320</div>
              <div className="small-muted">Products</div>
            </div>
          </div>
          <div className="card kpi">
            <div>
              <div className="num">1.2k</div>
              <div className="small-muted">Orders</div>
            </div>
          </div>
          <div className="card kpi">
            <div>
              <div className="num">$12.6k</div>
              <div className="small-muted">Revenue</div>
            </div>
          </div>
        </div>

        <div style={{marginTop:16}}>
          <h3 style={{color:"var(--primary)"}}>Recent products</h3>
          <div className="grid grid-cols-3" style={{marginTop:8}}>
            {Array.from({length:3}).map((_,i)=>(
              <div key={i} className="product-tile card">
                <img src={`https://picsum.photos/400/300?random=${i+4}`} alt="p" />
                <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontWeight:700}}>Product {i+1}</div>
                    <div className="small-muted">$ {25 + i*10}</div>
                  </div>
                  <button className="btn ghost">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{marginTop:16}}>
          <div className="grid grid-cols-3" style={{marginTop:8}}>
            {Array.from({length:3}).map((_,i)=>(
              <div key={i} className="product-tile card">
                <img src={`https://picsum.photos/400/300?random=${i+4}`} alt="p" />
                <div style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontWeight:700}}>Product {i+1}</div>
                    <div className="small-muted">$ {25 + i*10}</div>
                  </div>
                  <button className="btn ghost">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
