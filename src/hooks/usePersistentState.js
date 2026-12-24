import { useEffect, useState } from "react";

// One place for every storage key, so Doctors and Patients always agree.
export const STORAGE_KEYS = {
  doctors: "newlife.doctors.v1",
  patients: "newlife.patients.v1",
};

const readStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};

// Works like useState, but the value is loaded from and saved to browser storage,
// so it is still there after a refresh.
// Returns [value, setValue, saveFailed].
export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => readStored(key, initialValue));
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true); // storage full or blocked
    }
  }, [key, value]);

  return [value, setValue, saveFailed];
}

// Read-only version: used by the Patients page to get the doctors list that the
// Doctors page saved. It also updates if another browser tab changes the doctors.
export function useStoredValue(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === key || e.key === null) setValue(readStored(key, fallback));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return value;
}