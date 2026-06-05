import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { otherInitiatives } from "@/lib/data";

export default function OtherInitiatives() {
  return (
    <section className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-container">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue">
            // outras iniciativas
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Outras frentes que coloquei de pé
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {otherInitiatives.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="card card-hover group h-full p-6">
                <div className="flex items-start justify-between">
                  <span className="rounded-full border border-white/8 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink-faint">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-faint transition-colors group-hover:text-green" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
