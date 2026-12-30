import { useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

export function usePersistedState(key, initialValue, validate) {
  const [state, setState] = useState(() => {
    const saved = readStorage(key, initialValue);
    if (validate && !validate(saved)) {
      return typeof initialValue === "function" ? initialValue() : initialValue;
    }
    return saved;
  });

  useEffect(() => {
    writeStorage(key, state);
  }, [key, state]);

  return [state, setState];
}
