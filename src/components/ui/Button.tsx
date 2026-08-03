import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonSize = "sm" | "md" | "lg";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  as?: "button" | "a";
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; as?: "button" };

type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; as?: "a" };

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-amber-500 text-slate-950 shadow-md shadow-amber-200 hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-amber-300/70",
  secondary:
    "bg-slate-100 text-slate-950 border border-slate-300 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-amber-300/40",
  ghost:
    "bg-transparent text-amber-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-amber-300/40",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps | AnchorProps) {
  const classes = `inline-flex items-center justify-center rounded-2xl font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 disabled:cursor-not-allowed disabled:opacity-60 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a className={classes} href={href} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
