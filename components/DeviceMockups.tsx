import { Trophy, ScanLine, Gift, ChevronRight } from "lucide-react";

/* ----------------------------- Phone (IbraClube) ----------------------------- */

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[48px] opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(62,233,154,0.6), transparent 70%)",
        }}
      />
      <div className="relative rounded-[42px] border border-white/12 bg-[#0a0f14] p-2.5 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        <div className="absolute left-1/2 top-2.5 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
        <div className="overflow-hidden rounded-[32px] border border-white/8 bg-gradient-to-b from-surface to-base">
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] text-ink-faint">
            <span>9:41</span>
            <span className="font-mono text-green">IbraClube</span>
          </div>

          <div className="space-y-3 p-4 pt-4">
            {/* balance */}
            <div className="rounded-2xl border border-green/20 bg-green/[0.06] p-4">
              <div className="text-[10px] uppercase tracking-wide text-ink-faint">
                Seus pontos
              </div>
              <div className="mt-1 text-3xl font-semibold text-green">
                1.250<span className="ml-1 text-sm text-ink-dim">pts</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-green to-blue" />
              </div>
              <div className="mt-1.5 flex justify-between text-[9px] text-ink-faint">
                <span>Prata</span>
                <span>Ouro · faltam 600</span>
              </div>
            </div>

            {/* actions */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col gap-1 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <ScanLine className="h-4 w-4 text-blue" />
                <span className="text-[10px] text-ink-dim">Enviar NF</span>
              </div>
              <div className="flex flex-col gap-1 rounded-xl border border-white/8 bg-white/[0.02] p-3">
                <Trophy className="h-4 w-4 text-green" />
                <span className="text-[10px] text-ink-dim">Ranking</span>
              </div>
            </div>

            {/* ranking */}
            <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
              <div className="mb-2 text-[10px] uppercase tracking-wide text-ink-faint">
                Ranking nacional
              </div>
              {[
                ["1º", "Carlos M.", "8.4k"],
                ["2º", "Você", "1.2k"],
                ["3º", "Renato S.", "980"],
              ].map(([pos, name, pts], i) => (
                <div
                  key={pos}
                  className={`flex items-center justify-between py-1.5 text-[11px] ${
                    i === 1 ? "text-green" : "text-ink-dim"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-ink-faint">{pos}</span>
                    {name}
                  </span>
                  <span className="font-mono">{pts}</span>
                </div>
              ))}
            </div>

            {/* catalog */}
            <div className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] p-3">
              <span className="flex items-center gap-2 text-[11px] text-ink-dim">
                <Gift className="h-4 w-4 text-blue" />
                Catálogo de prêmios
              </span>
              <ChevronRight className="h-4 w-4 text-ink-faint" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Browser (Radar) ----------------------------- */

export function BrowserMockup() {
  return (
    <div className="relative w-full">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[40px] opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 60% 30%, rgba(76,185,255,0.55), transparent 70%)",
        }}
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#0a0f14] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
        {/* chrome */}
        <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex-1 truncate rounded-md border border-white/8 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-faint">
            app.radardeprecos.com / login
          </div>
        </div>

        {/* login screen */}
        <div className="relative grid place-items-center bg-grid px-6 py-14">
          <div className="w-full max-w-[300px] rounded-2xl border border-white/8 bg-base/80 p-6 backdrop-blur">
            <div className="mb-5 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-blue/30 bg-blue/10 font-mono text-xs font-bold text-blue">
                R
              </span>
              <div>
                <div className="text-sm font-semibold text-ink">Radar de Preços</div>
                <div className="text-[10px] text-ink-faint">Inteligência competitiva</div>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5 text-[11px] text-ink-faint">
                e-mail@empresa.com
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5 text-[11px] text-ink-faint">
                ••••••••••
              </div>
              <div className="rounded-lg bg-blue px-3 py-2.5 text-center text-[11px] font-semibold text-base">
                Entrar
              </div>
            </div>
          </div>
          <div className="mt-4 font-mono text-[10px] text-ink-faint">
            // dashboard em breve
          </div>
        </div>
      </div>
    </div>
  );
}
