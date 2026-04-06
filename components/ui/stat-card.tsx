import type { ReactNode } from "react";

export function StatCard({
  label,
  value,
  detail,
  icon
}: {
  label: string;
  value: string;
  detail: string;
  icon: ReactNode;
}) {
  return (
    <div className="panel rounded-card p-5">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-lg text-pine">{icon}</div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
    </div>
  );
}
