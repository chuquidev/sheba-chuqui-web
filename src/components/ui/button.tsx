import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline-light" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.95rem] font-semibold transition-colors duration-200 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "bg-white text-navy hover:bg-paper",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/10",
  ghost: "border border-line text-navy hover:border-brand hover:text-brand",
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", className, children, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  );
}

export const buttonClasses = (variant: Variant = "primary", className?: string) => cn(base, variants[variant], className);
