import { useCallback, useEffect, useState } from "react";
import { api } from "../api/client.js";

// Loads "doctors" or "patients" from the server and keeps them in sync.
// Every change is saved to the JSON file first; the screen updates only after the server confirms.
export default function useCollection(name) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await api.list(name));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action) => {
    try {
      const result = await action();
      setError("");
      return result;
    } catch (err) {
      setError(err.message);
      throw err; // lets a form show the message too
    }
  };

  const create = (record) =>
    run(async () => {
      const saved = await api.create(name, record);
      setItems((prev) => [...prev, saved]);
      return saved;
    });

  const update = (id, changes) =>
    run(async () => {
      const saved = await api.update(name, id, changes);
      setItems((prev) => prev.map((item) => (item.id === id ? saved : item)));
      return saved;
    });

  // ids can be one ID or a list of IDs
  const remove = (ids) =>
    run(async () => {
      const list = Array.isArray(ids) ? ids : [ids];
      try {
        await Promise.all(list.map((id) => api.remove(name, id)));
      } catch (err) {
        await load(); // some deletes may have worked, so show what is really saved
        throw err;
      }
      setItems((prev) => prev.filter((item) => !list.includes(item.id)));
    });

  return { items, loading, error, create, update, remove, reload: load };
}