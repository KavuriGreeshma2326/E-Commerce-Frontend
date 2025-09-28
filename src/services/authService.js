// minimal auth service - demo only
const KEY = "ec_demo_user";

async function login({ email, password }) {
  // Fake auth: accept any email with "@" and password length >= 3
  await new Promise(r => setTimeout(r, 500));
  if (!email.includes("@") || password.length < 3) throw new Error("Invalid credentials");
  const user = { id: "u1", name: "Admin", email };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

async function signup({ name, email, password }) {
  await new Promise(r => setTimeout(r, 500));
  if (!email.includes("@")) throw new Error("Invalid email");
  const user = { id: "u" + Date.now(), name, email };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

function logout() { localStorage.removeItem(KEY) }
function getUser(){ return JSON.parse(localStorage.getItem(KEY) || "null") }

export default { login, signup, logout, getUser };
