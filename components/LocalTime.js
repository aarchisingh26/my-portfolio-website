"use client";

import { useEffect, useState } from "react";

/** Live local time for a given IANA zone. Renders a placeholder until mounted to avoid hydration mismatch. */
export default function LocalTime({ timeZone }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const formatted = now
    ? new Intl.DateTimeFormat("en-CA", { timeZone, hour: "2-digit", minute: "2-digit", hour12: false }).format(now)
    : "--:--";

  return (
    <time dateTime={now?.toISOString()} suppressHydrationWarning>
      {formatted}
    </time>
  );
}
