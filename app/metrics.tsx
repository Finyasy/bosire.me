"use client";

import { useEffect, useRef, useState } from "react";

export type Metric = {
  /** Text shown before the animated number, e.g. "KES ". */
  prefix?: string;
  /** The number that counts up. */
  value: number;
  /** Text shown after the animated number, e.g. "B+" or "%+". */
  suffix?: string;
  label: string;
};

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);
const DURATION = 1400;

function CountUp({ metric }: { metric: Metric }) {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      const settle = requestAnimationFrame(() => setDisplay(metric.value));
      return () => cancelAnimationFrame(settle);
    }

    let frame = 0;
    let start = 0;

    const run = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / DURATION, 1);
      setDisplay(metric.value * EASE_OUT(progress));
      if (progress < 1) {
        frame = requestAnimationFrame(run);
      }
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frame = requestAnimationFrame(run);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [metric.value]);

  const rounded = Math.round(display);

  return (
    <article ref={ref} className="metric-card reveal">
      <strong>
        {metric.prefix}
        {rounded}
        {metric.suffix}
      </strong>
      <span>{metric.label}</span>
    </article>
  );
}

export default function Metrics({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="metrics">
      {metrics.map((metric) => (
        <CountUp key={metric.label} metric={metric} />
      ))}
    </div>
  );
}
