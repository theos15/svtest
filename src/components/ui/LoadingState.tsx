interface LoadingStateProps {
  label?: string;
  className?: string;
}

export default function LoadingState({ label = "Loading…", className = "" }: LoadingStateProps) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-8 text-slate-700 ${className}`}>
      <p className="text-sm font-medium text-slate-900">{label}</p>
      <div className="mt-4 grid gap-3">
        <div className="h-4 w-3/4 rounded-full bg-slate-200 animate-pulse" />
        <div className="h-4 w-full rounded-full bg-slate-200 animate-pulse" />
        <div className="h-4 w-5/6 rounded-full bg-slate-200 animate-pulse" />
      </div>
    </div>
  );
}
