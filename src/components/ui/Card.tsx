import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  className?: string;
  children: ReactNode;
}

export default function Card({
  title,
  description,
  className = "",
  children,
}: CardProps) {
  const hasTitle = Boolean(title);
  const titleId = title ? title.toLowerCase().replace(/\s+/g, "-") : undefined;
  const descriptionId = description && title ? `${titleId}-description` : undefined;

  return (
    <section
      className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40 ${className}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      {hasTitle ? (
        <div className="mb-4 space-y-2">
          <h3 id={titleId} className="text-lg font-semibold text-slate-950">
            {title}
          </h3>
          {description ? (
            <p id={descriptionId} className="text-sm leading-6 text-slate-600">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}
