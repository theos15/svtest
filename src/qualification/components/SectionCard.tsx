import type { ReactNode } from "react";
import Badge from "@/components/ui/Badge";

interface SectionCardProps {
  title: string;
  description?: string;
  complete?: boolean;
  children: ReactNode;
  actions?: ReactNode;
}

export default function SectionCard({ title, description, complete, children, actions }: SectionCardProps) {
  return (
    <section className="rounded-[2rem] border border-amber-200 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)] transition hover:shadow-[0_20px_60px_-35px_rgba(15,23,42,0.15)]">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
            {complete ? <Badge variant="accent">Complete</Badge> : <Badge variant="muted">In progress</Badge>}
          </div>
          {description ? <p className="max-w-2xl text-sm leading-6 text-slate-600">{description}</p> : null}
        </div>
        {actions ? <div className="flex items-center">{actions}</div> : null}
      </div>
      <div className="space-y-6">{children}</div>
    </section>
  );
}
