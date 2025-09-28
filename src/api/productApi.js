import api from "./api";

export async function list() {
  // If you have a backend: return api.request("/products");
  return api.request("/products");
}

export async function getById(id) {
  return api.request(`/products/${id}`);
}

export async function create(payload) {
  return api.request("/products", { method: "POST", body: JSON.stringify(payload) });
}

export async function update(id, payload) {
  return api.request(`/products/${id}`, { method: "PUT", body: JSON.stringify(payload) });
}

export async function remove(id) {
  return api.request(`/products/${id}`, { method: "DELETE" });
}

export default { list, getById, create, update, remove };
