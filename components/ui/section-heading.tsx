import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pine/70">{eyebrow}</p> : null}
        <div className="space-y-2">
          <h2 className="display-font text-3xl text-slate-900 md:text-4xl">{title}</h2>
          {description ? <p className="max-w-2xl text-sm leading-7 text-slate-600">{description}</p> : null}
        </div>
      </div>
      {action}
    </div>
  );
}
