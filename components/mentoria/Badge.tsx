import { BadgeCheck } from "lucide-react";

/** Selo premium "ACESSO VITALÍCIO". */
export default function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-[11px] font-bold tracking-[0.2em] text-ink sm:text-xs ${className}`}
      style={{
        background: "linear-gradient(100deg,#00DCE8,#5FE9F2 45%,#008DFF)",
        boxShadow: "0 0 0 1px rgba(255,255,255,.25) inset, 0 10px 30px -10px rgba(0,220,232,.7)",
      }}
    >
      <BadgeCheck className="size-4" aria-hidden />
      {children}
    </span>
  );
}
