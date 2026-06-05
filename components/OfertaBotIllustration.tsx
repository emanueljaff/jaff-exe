"use client";

import { motion } from "framer-motion";
import { Send, MessageCircle, Bot, Link2 } from "lucide-react";

function Node({
  icon,
  label,
  sub,
  accent,
  glow,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  accent: string;
  glow?: boolean;
}) {
  return (
    <div className="relative flex flex-col items-center gap-2 text-center">
      {glow && (
        <div
          aria-hidden
          className="absolute -inset-6 rounded-full opacity-50 blur-2xl"
          style={{ background: "radial-gradient(circle, rgba(62,233,154,0.5), transparent 70%)" }}
        />
      )}
      <div
        className="relative grid h-16 w-16 place-items-center rounded-2xl border bg-base"
        style={{ borderColor: accent, boxShadow: `0 0 30px -8px ${accent}` }}
      >
        <span style={{ color: accent }}>{icon}</span>
      </div>
      <div className="relative">
        <div className="text-sm font-medium text-ink">{label}</div>
        <div className="font-mono text-[10px] text-ink-faint">{sub}</div>
      </div>
    </div>
  );
}

function Connector({ vertical = false }: { vertical?: boolean }) {
  if (vertical) {
    return (
      <div className="relative h-12 w-px self-center overflow-hidden bg-white/10">
        <span className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-full rounded-full bg-green shadow-[0_0_12px_2px_var(--tw-shadow-color)] [--tw-shadow-color:theme(colors.green.glow)] [animation:flow_2.8s_ease-in-out_infinite] [animation-name:flow-y]" />
      </div>
    );
  }
  return (
    <div className="relative h-px flex-1 self-center overflow-hidden bg-white/10">
      <span className="absolute top-1/2 h-2 w-10 -translate-y-1/2 animate-flow rounded-full bg-gradient-to-r from-transparent via-green to-transparent" />
    </div>
  );
}

export default function OfertaBotIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full overflow-hidden rounded-2xl border border-white/8 bg-surface/60 p-8 sm:p-10"
    >
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div className="relative">
        <div className="mb-8 flex items-center gap-2 font-mono text-[11px] text-ink-faint">
          <Link2 className="h-3.5 w-3.5 text-green" />
          pipeline · captura → converte → distribui
        </div>

        {/* Desktop horizontal */}
        <div className="hidden items-center justify-between gap-3 sm:flex">
          <Node icon={<Send className="h-6 w-6" />} label="Telegram" sub="canais de oferta" accent="#4cb9ff" />
          <Connector />
          <Node icon={<Bot className="h-7 w-7" />} label="OfertaBot" sub="afilia + filtra" accent="#3ee99a" glow />
          <Connector />
          <Node icon={<MessageCircle className="h-6 w-6" />} label="WhatsApp" sub="grupos & listas" accent="#3ee99a" />
        </div>

        {/* Mobile vertical */}
        <div className="flex flex-col items-center gap-0 sm:hidden">
          <Node icon={<Send className="h-6 w-6" />} label="Telegram" sub="canais de oferta" accent="#4cb9ff" />
          <Connector vertical />
          <Node icon={<Bot className="h-7 w-7" />} label="OfertaBot" sub="afilia + filtra" accent="#3ee99a" glow />
          <Connector vertical />
          <Node icon={<MessageCircle className="h-6 w-6" />} label="WhatsApp" sub="grupos & listas" accent="#3ee99a" />
        </div>
      </div>

      <style>{`
        @keyframes flow-y {
          0% { transform: translate(-50%, 0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translate(-50%, 48px); opacity: 0; }
        }
      `}</style>
    </motion.div>
  );
}
