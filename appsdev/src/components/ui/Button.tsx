import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href?: string;
};

export function Button({ children, variant = "primary", className, href }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-slate-400",
        variant === "primary"
          ? "bg-slate-900 text-white hover:bg-slate-700"
          : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100",
        className,
      )}
    >
      {children}
    </a>
  );
}
