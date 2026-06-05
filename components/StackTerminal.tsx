import Reveal from "./Reveal";
import { stackGroups } from "@/lib/data";

export default function StackTerminal() {
  return (
    <section id="stack" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto grid max-w-container gap-12 md:grid-cols-[300px_1fr] md:gap-16">
        <Reveal>
          <div className="md:sticky md:top-28">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-green">
              // stack
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              As ferramentas que uso para construir
            </h2>
            <p className="mt-4 text-ink-dim">
              Um conjunto enxuto e moderno — do frontend à orquestração de
              automações e modelos de IA.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f14] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] text-ink-faint">
                jaff@exe: ~/stack
              </span>
            </div>

            <div className="space-y-5 p-5 font-mono text-sm sm:p-7">
              <div className="text-ink-faint">
                <span className="text-green">$</span> tree --stack
              </div>
              {stackGroups.map((group) => (
                <div key={group.label}>
                  <div className="text-blue">{group.label}</div>
                  {group.items.map((item, i) => {
                    const last = i === group.items.length - 1;
                    return (
                      <div key={item} className="text-ink-dim">
                        <span className="text-ink-faint">
                          {last ? "└── " : "├── "}
                        </span>
                        {item}
                      </div>
                    );
                  })}
                </div>
              ))}
              <div className="text-ink-faint">
                <span className="text-green">$</span>{" "}
                <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-green align-middle" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
