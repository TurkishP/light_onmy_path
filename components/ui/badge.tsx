import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  neutral: "bg-white/70 text-slate-700 border-slate-200/80",
  warm: "bg-amber-50 text-amber-800 border-amber-200/80",
  pine: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  plum: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200/80",
  rose: "bg-rose-50 text-rose-800 border-rose-200/80"
} as const;

export function Badge({
  children,
  variant = "neutral"
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold", variants[variant])}>
      {children}
    </span>
  );
}
