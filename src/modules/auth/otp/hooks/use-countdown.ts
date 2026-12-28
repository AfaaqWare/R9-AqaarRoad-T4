"use client";

import { useCallback, useEffect, useState } from "react";

export function useCountdown(initial: number) {
  const [seconds, setSeconds] = useState(initial);

  useEffect(() => {
    if (seconds === 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  const restart = useCallback(() => setSeconds(initial), [initial]);
  const stop = useCallback(() => setSeconds(0), []);

  return { seconds, restart, stop };
}