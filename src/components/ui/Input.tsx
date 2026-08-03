import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  description?: string;
  error?: string;
}

export default function Input({
  id,
  label,
  description,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <label htmlFor={id} className="font-medium text-slate-950">
          {label}
        </label>
        {error ? <span className="text-rose-300">{error}</span> : null}
      </div>
      <input
        id={id}
        className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20 ${className}`}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={description ? `${id}-hint` : undefined}
        {...props}
      />
      {description ? (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {description}
        </p>
      ) : null}
    </div>
  );
}
