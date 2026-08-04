import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
}

const variantStyles = {
  primary: "bg-[#d4b650] text-slate-950 hover:bg-[#c7a941]",
  secondary: "bg-white text-slate-950 ring-1 ring-amber-300/40 hover:bg-amber-50",
  ghost: "bg-transparent text-slate-950 hover:bg-slate-100",
};

const sizeStyles = {
  lg: "h-14 rounded-2xl px-6 text-base font-semibold",
  md: "h-11 rounded-2xl px-5 text-sm font-semibold",
  sm: "h-9 rounded-xl px-4 text-sm font-semibold",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: Props) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent transition duration-150",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
