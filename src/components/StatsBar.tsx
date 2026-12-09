"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 4, suffix: "", label: "Years Doctoral Research", icon: "fas fa-microscope", delay: "" },
  { target: 6, suffix: "+", label: "Years Software Engineering", icon: "fas fa-code", delay: "fade-in-delay-1" },
  { target: 2, suffix: "", label: "Journal Articles", icon: "fas fa-book-open", delay: "fade-in-delay-2" },
  { target: 4, suffix: "", label: "International Conferences", icon: "fas fa-globe", delay: "fade-in-delay-3" },
];

function StatItem({
  target,
  suffix,
  label,
  icon,
  delay,
}: {
  target: number;
  suffix: string;
  label: string;
  icon: string;
  delay: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / 1500, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.floor(eased * target));
          if (progress < 1) frame = requestAnimationFrame(step);
          else setValue(target);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <div className={`stat-item fade-in ${delay}`} ref={ref}>
      <div className="stat-icon">
        <i className={icon} />
      </div>
      <div>
        <div className="stat-number">
          {value}
          {suffix}
        </div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-container">
        {STATS.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}
