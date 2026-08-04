import type { ReactNode } from "react";
import clsx from "clsx";

interface Props {
  children: ReactNode;
  variant?: "accent" | "muted";
}

const variantStyles = {
  accent: "bg-amber-100 text-amber-900",
  muted: "bg-slate-100 text-slate-700",
};

export default function Badge({ children, variant = "muted" }: Props) {
  return <span className={clsx("inline-flex rounded-full px-3 py-1 text-xs font-semibold", variantStyles[variant])}>{children}</span>;
}
