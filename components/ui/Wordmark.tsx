import { cn } from "@/lib/cn";

/**
 * A typographic stand-in for the PickleHaus logo. The authentic logo was not
 * available with permission, so this is clearly a concept wordmark.
 */
export function Wordmark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "font-display inline-flex items-baseline gap-[0.08em] text-[1.15rem] leading-none tracking-[-0.03em]",
        tone === "light" ? "text-paper" : "text-navy",
        className,
      )}
    >
      <span>Pickle</span>
      <span className="relative">
        Haus
        <span
          aria-hidden
          className="bg-orange absolute -top-[0.18em] -right-[0.42em] size-[0.36em] rounded-full"
        />
      </span>
      <span className="sr-only">TT</span>
      <span
        aria-hidden
        className={cn(
          "ml-[0.55em] font-sans text-[0.5em] font-bold tracking-[0.12em]",
          tone === "light" ? "text-ice/70" : "text-blue",
        )}
      >
        TT
      </span>
    </span>
  );
}
