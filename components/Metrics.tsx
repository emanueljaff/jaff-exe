"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { metrics } from "@/lib/data";

function parse(value: string) {
  const num = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  return { num, suffix };
}

function Counter({ value }: { value: string }) {
  const { num, suffix } = parse(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * num));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, num]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section className="relative px-6 py-12">
      <div className="mx-auto max-w-container">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/[0.04] md:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="group bg-base px-6 py-9 text-center transition-colors hover:bg-surface"
            >
              <div className="text-4xl font-semibold tracking-tight text-gradient-accent sm:text-5xl">
                <Counter value={m.value} />
              </div>
              <div className="mt-2 text-sm text-ink-dim">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
