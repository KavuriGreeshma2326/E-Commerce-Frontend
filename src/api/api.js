const API_BASE = "/api";

async function request(path, opts = {}) {
  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) {
    const body = await res.json().catch(()=>({}));
    throw new Error(body.message || `Request failed ${res.status}`);
  }
  return res.json().catch(()=> ({}));
}

export default { request };
