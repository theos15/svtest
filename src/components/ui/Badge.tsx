import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "muted" | "accent";
}

const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  muted: "bg-slate-100 text-slate-900",
  accent: "bg-amber-100 text-amber-950",
};

export default function Badge({ children, variant = "muted" }: BadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]}`}>{children}</span>;
}
