import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/6 px-6 py-10">
      <div className="mx-auto flex max-w-container flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-md border border-green/30 bg-green/10 font-mono text-[10px] font-bold text-green">
            J
          </span>
          <span className="font-mono text-sm text-ink-dim">{profile.brand}</span>
        </div>
        <p className="text-center font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name} · Negócios · Tecnologia · Resultados
        </p>
      </div>
    </footer>
  );
}
