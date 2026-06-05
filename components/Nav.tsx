"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#stack", label: "Stack" },
  { href: "#contato", label: "Contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-container items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "border border-white/10 bg-base/70 backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <a href="#" className="group flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-green/30 bg-green/10 font-mono text-[11px] font-bold text-green">
            J
          </span>
          <span className="font-mono text-sm font-semibold tracking-tight text-ink">
            {profile.brand}
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-1.5 text-sm text-ink-dim transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contato"
          className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-green/40 hover:text-green"
        >
          Vamos conversar
        </a>
      </nav>
    </header>
  );
}
