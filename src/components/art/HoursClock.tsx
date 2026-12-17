/* A clock face with the clinic's open hours, 3 to 11, painted as a sunshine arc, and Lahore's time on the hands. */
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const point = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [Number((120 + r * Math.sin(a)).toFixed(2)), Number((120 - r * Math.cos(a)).toFixed(2))] as const;
};

function lahoreNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { h: read("hour"), m: read("minute") };
}

export function HoursClock({ className }: { className?: string }) {
  /* 3:00 until the browser tells us the time, so the server and first render agree. */
  const [time, setTime] = useState({ h: 15, m: 0 });
  useEffect(() => {
    const update = () => setTime(lahoreNow());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const [x1, y1] = point(100, 90);
  const [x2, y2] = point(100, 330);
  return (
    <svg viewBox="0 0 240 240" className={cn("w-full max-w-sm", className)} role="img" aria-label="Clock face showing the clinic open from 3 to 11 pm, with the current time in Lahore">
      <circle cx="120" cy="120" r="114" className="fill-bg" />
      <path d={`M${x1} ${y1}A100 100 0 1 1 ${x2} ${y2}`} fill="none" className="clock-arc stroke-sun" strokeWidth="14" strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => {
        const [a, b] = point(84, i * 30);
        const [c, d] = point(i % 3 === 0 ? 72 : 78, i * 30);
        return <line key={i} x1={a} y1={b} x2={c} y2={d} className="stroke-fg" strokeWidth={i % 3 === 0 ? 3.5 : 2} strokeLinecap="round" />;
      })}
      {[12, 3, 6, 9].map((n) => {
        const [x, y] = point(57, n * 30);
        return (
          <text key={n} x={x} y={y} textAnchor="middle" dominantBaseline="central" className="fill-fg font-display text-lg font-bold">
            {n}
          </text>
        );
      })}
      <g style={{ transform: `rotate(${(time.h % 12) * 30 + time.m / 2}deg)`, transformOrigin: "120px 120px" }}>
        <line x1="120" y1="128" x2="120" y2="78" className="stroke-fg" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g style={{ transform: `rotate(${time.m * 6}deg)`, transformOrigin: "120px 120px" }}>
        <line x1="120" y1="132" x2="120" y2="52" className="stroke-accent" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M120 128c-6-4-9-7-9-10.5a4.6 4.6 0 0 1 9-1.8a4.6 4.6 0 0 1 9 1.8c0 3.500-3 6.5-9 10.500Z" className="fill-coral" />
    </svg>
  );
}
