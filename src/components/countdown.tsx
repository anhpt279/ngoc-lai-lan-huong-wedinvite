"use client";

import { useEffect, useState } from "react";

type Remaining = {
  days: number;
  hours: number | null;
  minutes: number | null;
  seconds: number | null;
};

export function Countdown({
  date,
  time,
}: {
  date: string;
  time: string;
}) {
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  useEffect(() => {
    const timeParts = time.match(/\d+/g);
    const hour = Number(timeParts?.[0] || 0);
    const minute = Number(timeParts?.[1] || 0);
    const exactTime =
      Boolean(timeParts?.length) &&
      hour >= 0 &&
      hour <= 23 &&
      minute >= 0 &&
      minute <= 59;
    const update = () => {
      if (!exactTime) {
        const today = new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Ho_Chi_Minh",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date());
        const days = Math.max(
          0,
          Math.round(
            (Date.parse(`${date}T00:00:00+07:00`) -
              Date.parse(`${today}T00:00:00+07:00`)) /
              86400000,
          ),
        );
        setRemaining({ days, hours: null, minutes: null, seconds: null });
        return;
      }
      const target = Date.parse(
        `${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00+07:00`,
      );
      const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setRemaining({
        days: Math.floor(seconds / 86400),
        hours: Math.floor(seconds / 3600) % 24,
        minutes: Math.floor(seconds / 60) % 60,
        seconds: seconds % 60,
      });
    };
    update();
    const timer = window.setInterval(update, exactTime ? 1000 : 60000);
    return () => window.clearInterval(timer);
  }, [date, time]);

  const cells = [
    { label: "Ngày", value: remaining?.days },
    { label: "Giờ", value: remaining?.hours },
    { label: "Phút", value: remaining?.minutes },
    { label: "Giây", value: remaining?.seconds },
  ];
  return (
    <div className="countdown" aria-live="off">
      {cells.map((cell) => (
        <div className="countdown-cell" key={cell.label}>
          <span
            className="countdown-number"
            aria-label={
              cell.value == null
                ? `${cell.label} để trống`
                : undefined
            }
          >
            {cell.value == null
              ? "\u00a0"
              : String(cell.value).padStart(2, "0")}
          </span>
          <span>{cell.label}</span>
        </div>
      ))}
    </div>
  );
}
