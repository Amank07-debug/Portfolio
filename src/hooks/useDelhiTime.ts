import { useEffect, useState } from 'react';

const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

/** Current time in New Delhi (HH:MM), refreshed every 15 seconds. */
export function useDelhiTime() {
  const [now, setNow] = useState(() => fmt.format(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setNow(fmt.format(new Date())), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
