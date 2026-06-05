import { Linkedin, Github, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { contacts } from "@/lib/data";

const icons: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin className="h-5 w-5" />,
  GitHub: <Github className="h-5 w-5" />,
  WhatsApp: <MessageCircle className="h-5 w-5" />,
  "E-mail": <Mail className="h-5 w-5" />,
};

export default function Contact() {
  return (
    <section id="contato" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-container">
        <Reveal>
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-green">
              // contato
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              <span className="text-gradient">Vamos construir algo que </span>
              <span className="text-gradient-accent">gere resultado.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-ink-dim">
              Aberto a projetos, parcerias e conversas sobre produtos digitais,
              automação e IA.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-12 grid max-w-2xl gap-3 sm:grid-cols-2">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="card card-hover group flex items-center justify-between p-5"
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/8 bg-white/[0.02] text-ink-dim transition-colors group-hover:text-green">
                    {icons[c.label]}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{c.label}</span>
                    <span className="block font-mono text-xs text-ink-faint">
                      {c.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
