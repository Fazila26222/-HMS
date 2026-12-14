const API = "http://localhost:3001";

const request = async (path, options = {}) => {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

export const api = {
  getAll: (table, query = "") => request(`/${table}${query}`),
  getOne: (table, id) => request(`/${table}/${id}`),
  create: (table, data) =>
    request(`/${table}`, { method: "POST", body: JSON.stringify(data) }),
  update: (table, id, data) =>
    request(`/${table}/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (table, id) => request(`/${table}/${id}`, { method: "DELETE" }),
};