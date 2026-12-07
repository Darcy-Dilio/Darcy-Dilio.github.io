"use client";

import { useEffect, useState } from "react";

export function WiiClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 10_000);
    return () => window.clearInterval(timer);
  }, []);

  const hours24 = now?.getHours() ?? 0;
  const meridiem = hours24 >= 12 ? "PM" : "AM";
  const hours = hours24 % 12 || 12;
  const minutes = now ? String(now.getMinutes()).padStart(2, "0") : "--";
  const weekday = now
    ? new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(now)
    : "";
  const dateLabel = now ? `${weekday} ${now.getMonth() + 1}/${now.getDate()}` : "— —";
  const fullLabel = now
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "short",
      }).format(now)
    : "Clock loading";

  return (
    <div className="select-none text-right">
      <span className="sr-only" aria-live="off">
        {fullLabel}
      </span>
      <div className="flex items-baseline justify-end gap-1.5" aria-hidden>
        <span className="wii-clock text-[clamp(25px,3.2vw,42px)] font-semibold leading-none">
          {hours}:{minutes}
        </span>
        <span className="text-[9px] font-extrabold tracking-[0.08em] text-[#8b969c]">
          {now ? meridiem : ""}
        </span>
      </div>
      <div
        className="mt-1 text-[clamp(10px,1.05vw,14px)] font-extrabold tracking-[0.06em] text-[#7f8b92]"
        aria-hidden
      >
        {dateLabel}
      </div>
    </div>
  );
}
