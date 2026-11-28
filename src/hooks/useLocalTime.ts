import { useEffect, useState } from 'react';

/** Current time in a given time zone (e.g. "8:39 PM"), updated every 30 seconds. */
export function useLocalTime(timeZone: string): string {
  // Intl formats the time for that zone using the browser's built-in data.
  const format = () =>
    new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(
      new Date(),
    );

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30_000);
    // Stops the timer when the component goes away.
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format only depends on timeZone
  }, [timeZone]);

  return time;
}
