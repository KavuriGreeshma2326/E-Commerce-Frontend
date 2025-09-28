import api from "./api";

export async function list(){
  return api.request("/users");
}
export async function create(payload){
  return api.request("/users", { method: "POST", body: JSON.stringify(payload) });
}
export default { list, create };
