import React from "react";
import { Link } from "react-router-dom";

export default function HomePage(){
  return (
    <div className="container">
      <div className="hero card">
        <div className="left">
          <h1>Beautiful Goods — Curated for you</h1>
          <p>Discover handcrafted products and apparel with a modern, minimalist design. Free shipping over $50.</p>
          <div style={{display:"flex",gap:10,marginTop:12}}>
            <Link to="/products" className="btn">Shop Now</Link>
            <Link to="/products/add" className="btn ghost">Sell with us</Link>
          </div>
        </div>
        <div style={{flex:1,minWidth:220,display:"flex",justifyContent:"center"}}>
          <img alt="hero" style={{width:"100%",maxWidth:360,borderRadius:12}} src="https://cdn.shopify.com/b/shopify-brochure2-assets/29eed0563b11ee79a7663cc169804108.png?originalWidth=1680&originalHeight=1260"/>
        </div>
      </div>

      <section style={{ marginTop: 16 }}>
  <h3 style={{ color: "var(--primary)" }}>Featured products</h3>
  <div className="grid grid-cols-3 gap-4" style={{ marginTop: 10 }}>
    {[
      {
        name: "Maroon Shirt",
        price: 399,
        image:
          "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/d/z/m/l-sept24-csmssrt7104-campus-sutra-original-imahccycv7yx8aug.jpeg?q=70",
      },
      {
        name: "Mistyrose Dress",
        price: 499,
        image:
          "https://www.meerasplussizestore.com/cdn/shop/files/Rc-SCL_8734.jpg?v=1735387259&width=1200",
      },
      {
        name: "White Sneakers",
        price: 599,
        image:
          "https://assets.ajio.com/medias/sys_master/root/20250408/DKrq/67f54fa655340d4b4fbdd9d2/-473Wx593H-701429491-white-MODEL.jpg",
      },
      {
        name: "Blue Denim Jacket",
        price: 699,
        image:
          "https://m.media-amazon.com/images/I/81aQfi--wgL._SY741_.jpg",
      },
      {
        name: "Black Handbag",
        price: 799,
        image:
          "https://cpimg.tistatic.com/08055494/b/4/Ladies-Designer-Black-Handbag.jpg"
      },{
        name: "Smartwatch",
        price: 899,
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCnlsce46Ivi_wNagjC0Fn4kEtmol0BiLYDQ&s",
      },
    ].map((p, i) => (
      <div key={i} className="card product-tile p-2 shadow-md rounded-lg">
        <img src={p.image} alt={p.name} className="w-full h-48 object-cover rounded-md" />
        <div
          style={{
            width: "90%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 8,
          }}
        >
          <div>
            <div style={{ fontWeight: 700 }}>{p.name}</div>
            <div className="small-muted">$ {p.price}</div>
          </div>
          <button className="btn ghost">View</button>
        </div>
      </div>
    ))}
  </div>
</section>

    </div>
  );
}
