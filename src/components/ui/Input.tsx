import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  description?: string;
  error?: string;
}

export default function Input({ id, label, description, error, className, ...props }: InputProps) {
  const describedBy = [description ? `${id}-description` : null, error ? `${id}-error` : null].filter(Boolean).join(" ");

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-950">
        {label}
      </label>
      <input
        id={id}
        aria-describedby={describedBy || undefined}
        aria-invalid={Boolean(error)}
        className={clsx(
          "w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm shadow-slate-200/40 transition focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/20 disabled:cursor-not-allowed disabled:opacity-70 placeholder:text-slate-400",
          error && "border-rose-500 focus:ring-rose-200",
          className
        )}
        {...props}
      />
      {description ? <p id={`${id}-description`} className="text-sm text-slate-500">{description}</p> : null}
      {error ? <p id={`${id}-error`} className="text-sm text-rose-500">{error}</p> : null}
    </div>
  );
}
