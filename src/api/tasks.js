// Use VITE_API_URL without trailing slashes. Only local development has a default.
const BASE_URL = (
  import.meta.env.VITE_API_URL?.trim() || (import.meta.env.DEV ? "http://localhost:5000" : "")
).replace(/\/+$/, "");
const API_URL = `${BASE_URL}/api/tasks`;

// fetch() does not throw on 4xx/5xx, so check res.ok ourselves
async function request(path = "", options = {}) {
  if (!BASE_URL) throw new Error("VITE_API_URL is not set");
  const res = await fetch(API_URL + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  // a non-JSON reply (such as an HTML page) means the URL is wrong
  if (!res.ok || data === null) throw new Error(data?.error || "Request failed");
  return data;
}

export const getTasks = () => request();
export const createTask = (task) => request("", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, changes) => request(`/${id}`, { method: "PUT", body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/${id}`, { method: "DELETE" });
