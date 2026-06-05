import Reveal from "./Reveal";
import ProjectShowcase from "./ProjectShowcase";
import { mainProjects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projetos" className="relative pt-24 sm:pt-32">
      <div className="mx-auto max-w-container px-6">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-green">
            // projetos principais
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            Produtos completos, do problema de negócio ao deploy
          </h2>
          <p className="mt-4 max-w-xl text-ink-dim">
            Três projetos centrais que unem produto, automação e inteligência
            artificial para resolver dores reais de operação e vendas.
          </p>
        </Reveal>
      </div>

      <div className="mt-12">
        {mainProjects.map((project, i) => (
          <ProjectShowcase key={project.id} project={project} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
