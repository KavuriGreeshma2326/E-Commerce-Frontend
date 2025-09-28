// uses localStorage fallback if /api not set up
import productApi from "../api/productApi";

const LS_KEY = "ec_products_demo";

function _getLocal(){
  const raw = localStorage.getItem(LS_KEY);
  if(!raw){
    const seed = [
      { id: "1", title: "Maroon Tee", price: "25", description: "Soft cotton tee", imageUrl: "" },
      { id: "2", title: "Misty Dress", price: "65", description: "Flowy dress", imageUrl: "" },
      { id: "3", title: "White Sneakers", price: "80", description: "Comfortable shoes", imageUrl: "" },
    ];
    localStorage.setItem(LS_KEY, JSON.stringify(seed));
    return seed;
  }
  return JSON.parse(raw);
}

async function list(){
  try{
    // try backend
    const data = await productApi.list();
    if(Array.isArray(data)) return data;
  }catch(e){ /* fallback */ }
  return _getLocal();
}

async function getById(id){
  try{
    return await productApi.getById(id);
  }catch(e){
    return _getLocal().find(p=>p.id === String(id));
  }
}

async function create(payload){
  try{ return await productApi.create(payload); }catch(e){}
  const items = _getLocal();
  const id = String(Date.now());
  const newItem = { id, ...payload };
  items.unshift(newItem);
  localStorage.setItem(LS_KEY, JSON.stringify(items));
  return newItem;
}

async function update(id, payload){
  try{ return await productApi.update(id, payload); }catch(e){}
  const items = _getLocal().map(p=>p.id === String(id) ? {...p,...payload} : p);
  localStorage.setItem(LS_KEY, JSON.stringify(items));
  return items.find(p=>p.id === String(id));
}

async function remove(id){
  try{ return await productApi.remove(id); }catch(e){}
  const items = _getLocal().filter(p=>p.id !== String(id));
  localStorage.setItem(LS_KEY, JSON.stringify(items));
  return true;
}

export default { list, getById, create, update, remove };
