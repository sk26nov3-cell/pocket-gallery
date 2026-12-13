import { useCallback, useEffect, useState } from "react";
import { getSetting, setSetting } from "../db/repository";

export function useSettings() {
  const [highContrast, setHighContrast] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    Promise.all([
      getSetting("highContrast", "false"),
      getSetting("dataSaver", "false")
    ]).then(([contrast, saver]) => {
      if (!alive) return;
      setHighContrast(contrast === "true");
      setDataSaver(saver === "true");
      setReady(true);
    }).catch(() => setReady(true));
    return () => { alive = false; };
  }, []);

  const updateContrast = useCallback(async (value: boolean) => {
    setHighContrast(value);
    await setSetting("highContrast", String(value));
  }, []);
  const updateDataSaver = useCallback(async (value: boolean) => {
    setDataSaver(value);
    await setSetting("dataSaver", String(value));
  }, []);

  return { highContrast, dataSaver, ready, updateContrast, updateDataSaver };
}
