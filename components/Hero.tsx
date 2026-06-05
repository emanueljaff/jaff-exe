"use client";

import { motion } from "framer-motion";
import { ArrowRight, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-6 pt-28 pb-20">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-ink-dim">
            <span className="h-1.5 w-1.5 animate-pulse-line rounded-full bg-green" />
            {profile.brand} · {profile.name}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-8 text-balance text-5xl font-semibold leading-[0.98] tracking-tight sm:text-7xl"
        >
          <span className="text-gradient">{profile.headline[0]}</span>{" "}
          <span className="text-gradient">{profile.headline[1]}</span>{" "}
          <span className="text-gradient-accent">{profile.headline[2]}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-ink-dim sm:text-lg"
        >
          {profile.subheadline}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {profile.highlights.map((h) => (
            <span
              key={h}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 font-mono text-xs text-ink-dim"
            >
              {h}
            </span>
          ))}
        </motion.div>

        <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#projetos"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-green px-6 py-3 text-sm font-semibold text-base transition-all hover:brightness-110 hover:shadow-[0_0_44px_-6px_var(--tw-shadow-color)] [--tw-shadow-color:theme(colors.green.glow)]"
          >
            Ver Projetos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.brand ? "https://linkedin.com/in/jaffemanuel" : "#"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.02] px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-white/25"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
