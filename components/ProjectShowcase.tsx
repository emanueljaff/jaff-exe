import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { PhoneMockup, BrowserMockup } from "./DeviceMockups";
import OfertaBotIllustration from "./OfertaBotIllustration";
import type { MainProject } from "@/lib/data";

function Visual({ kind }: { kind: MainProject["visual"] }) {
  if (kind === "phone") return <PhoneMockup />;
  if (kind === "browser") return <BrowserMockup />;
  return <OfertaBotIllustration />;
}

export default function ProjectShowcase({
  project,
  flip,
}: {
  project: MainProject;
  flip: boolean;
}) {
  return (
    <div className="relative border-t border-white/6 py-20 sm:py-28">
      <div
        className={`mx-auto grid max-w-container items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 ${
          flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Text */}
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-ink-faint">{project.index}</span>
              <span className="rounded-full border border-green/25 bg-green/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-green">
                {project.badge}
              </span>
            </div>

            <h3 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {project.name}
            </h3>

            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-dim">
              {project.description}
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-ink-dim">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-green/25 bg-green/[0.08]">
                    <Check className="h-3 w-3 text-green" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                Como funciona
              </div>
              <ul className="space-y-1.5">
                {project.details.map((d) => (
                  <li key={d} className="flex gap-2 text-sm leading-relaxed text-ink-dim">
                    <span className="select-none text-green">›</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-white/8 bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-ink-dim"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal delay={0.12}>
          <div className="flex flex-col items-center gap-3">
            <Visual kind={project.visual} />
            <span className="font-mono text-[11px] text-ink-faint">
              {project.screenshotNote}
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
