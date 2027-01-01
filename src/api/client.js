// Talks to the JSON API in /server (start it with: npm run server).
// To use another address, set VITE_API_URL in .env, for example VITE_API_URL=http://localhost:4000
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the server. Start it with: npm run server");
  }
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body.error) message = body.error;
    } catch {
      /* keep the default message */
    }
    throw new Error(message);
  }
  return res.status === 204 ? null : res.json();
}

// collection is "doctors" or "patients"
export const api = {
  list: (collection) => request(`/api/${collection}`),
  create: (collection, record) =>
    request(`/api/${collection}`, { method: "POST", body: JSON.stringify(record) }),
  update: (collection, id, changes) =>
    request(`/api/${collection}/${id}`, { method: "PUT", body: JSON.stringify(changes) }),
  remove: (collection, id) => request(`/api/${collection}/${id}`, { method: "DELETE" }),
};

// A saved photo is a server path (/uploads/...); a freshly chosen one is a data: URL preview.
export const photoUrl = (photo) =>
  !photo ? "" : photo.startsWith("data:") ? photo : `${API_URL}${photo}`;