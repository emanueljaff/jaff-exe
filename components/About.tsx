import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function About() {
  return (
    <section id="sobre" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-container gap-12 md:grid-cols-[260px_1fr] md:gap-20">
        <Reveal>
          <div className="md:sticky md:top-28">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-green">
              // sobre
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Trajetória na interseção entre negócios e tecnologia
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          {profile.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-ink-dim">
                <span className="mr-3 font-mono text-sm text-ink-faint">
                  0{i + 1}
                </span>
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
