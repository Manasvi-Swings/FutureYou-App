import { useEffect, useState } from "react";
import { toDateKey } from "../utils/date.js";

export function useTodayDate() {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setToday(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return { today, dateKey: toDateKey(today) };
}
