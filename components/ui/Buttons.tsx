import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost-light" | "ghost-dark" | "solid-dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-orange text-navy hover:bg-[#ff8a4c] shadow-[0_10px_30px_-12px_rgb(244_119_53/0.7)]",
  "ghost-light":
    "text-paper ring-1 ring-inset ring-paper/35 hover:ring-paper hover:bg-paper/5",
  "ghost-dark":
    "text-navy ring-1 ring-inset ring-navy/25 hover:ring-navy hover:bg-navy/5",
  "solid-dark": "bg-navy text-paper hover:bg-navy-soft",
};

export const buttonClasses = (variant: Variant, className?: string) =>
  cn(
    "group/button inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-[background-color,box-shadow,color,transform] duration-200 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100",
    variants[variant],
    className,
  );

export function ButtonLink({
  variant = "primary",
  className,
  children,
  external,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      className={buttonClasses(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export function DemoTag({
  children = "Demo content",
  tone = "dark",
  className,
}: {
  children?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.14em] uppercase",
        tone === "dark"
          ? "bg-navy/8 text-navy ring-navy/15 ring-1 ring-inset"
          : "bg-paper/10 text-ice ring-paper/20 ring-1 ring-inset",
        className,
      )}
    >
      <span className="bg-orange size-1.5 rounded-full" aria-hidden />
      {children}
    </span>
  );
}
