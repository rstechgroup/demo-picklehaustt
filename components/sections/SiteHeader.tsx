"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { business, navItems } from "@/data/business";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo, selectSpring } from "@/lib/motion";
import { useActiveSection } from "@/lib/useActiveSection";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Wordmark } from "@/components/ui/Wordmark";

const sectionIds = navItems.map((n) => n.id);

export function SiteHeader() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [
          menuButtonRef.current,
          ...panelRef.current.querySelectorAll<HTMLElement>("a,button"),
        ].filter(Boolean) as HTMLElement[];
        const i = focusables.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey
          ? (i - 1 + focusables.length) % focusables.length
          : (i + 1) % focusables.length;
        e.preventDefault();
        focusables[next]?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  // Anchor jumps from the mobile menu wait until the scroll lock is released.
  const pendingHash = useRef<string | null>(null);
  useEffect(() => {
    if (open || !pendingHash.current) return;
    const hash = pendingHash.current;
    pendingHash.current = null;
    document.querySelector(hash)?.scrollIntoView({ block: "start" });
    history.replaceState(null, "", hash);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className={cn(
          "relative z-10 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          solid
            ? "bg-navy/92 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-md"
            : "bg-transparent",
        )}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: duration.medium, ease: easeOutExpo, delay: 0.5 }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[4.5rem]"
        >
          <a
            href="#home"
            className="shrink-0 rounded-md"
            aria-label="PickleHausTT — back to top"
            onClick={(e) => {
              if (!open) return;
              e.preventDefault();
              pendingHash.current = "#home";
              close(false);
            }}
          >
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-paper" : "text-ice/70 hover:text-paper",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="bg-paper/10 absolute inset-0 rounded-full"
                        transition={selectSpring}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#book"
              className="bg-orange text-navy hidden min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors hover:bg-[#ff8a4c] sm:inline-flex"
            >
              Book a Court
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="text-paper hover:bg-paper/10 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (open ? close() : setOpen(true))}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: duration.micro }}
                >
                  {open ? (
                    <X className="size-6" aria-hidden />
                  ) : (
                    <Menu className="size-6" aria-hidden />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={panelRef}
            className="bg-navy court-grid fixed inset-0 flex flex-col px-6 pt-24 pb-10 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: duration.medium, ease: easeOutExpo }}
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      pendingHash.current = item.href;
                      close(false);
                    }}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "font-display flex items-center justify-between py-2 text-[clamp(2rem,9vw,3.5rem)] leading-none",
                      active === item.id ? "text-orange" : "text-paper",
                    )}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%", transition: { duration: 0.2 } }}
                    transition={{
                      duration: duration.medium,
                      ease: easeOutExpo,
                      delay: 0.12 + i * 0.05,
                    }}
                  >
                    {item.label}
                    <ArrowRight className="size-7 opacity-50" aria-hidden />
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="border-paper/15 mt-auto flex flex-col gap-4 border-t pt-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4, duration: duration.short }}
            >
              <p className="text-ice/70 text-sm">
                {business.location.area}, {business.location.country} ·{" "}
                {business.hours.label}
              </p>
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper inline-flex items-center gap-2 text-sm font-semibold"
              >
                <InstagramIcon className="size-5" />
                Follow {business.instagram.handle}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
