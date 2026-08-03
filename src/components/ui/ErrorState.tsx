import type { ReactNode } from "react";

interface ErrorStateProps {
  title?: string;
  description: string;
  action?: ReactNode;
}

export default function ErrorState({ title = "Something went wrong", description, action }: ErrorStateProps) {
  return (
    <div className="rounded-3xl border border-rose-500/10 bg-rose-500/5 p-8 text-slate-900">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-900">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-800">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
