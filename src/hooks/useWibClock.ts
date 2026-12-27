import { useEffect, useState } from "react";

function formatCurrentWibTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);

  return `${formatted.replace(/\./g, ":")} WIB`;
}

/**
 * Provides a live Asia/Jakarta (WIB) formatted clock string updated every second.
 */
export function useWibClock(): string {
  const [currentTime, setCurrentTime] = useState<string>(() =>
    formatCurrentWibTime(new Date()),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(formatCurrentWibTime(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return currentTime;
}
