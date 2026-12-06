"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { business } from "@/data/business";
import { galleryItems, updateMilestones } from "@/data/content";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo, selectSpring } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/Buttons";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MaskedHeading, Reveal } from "@/components/ui/Reveal";

export function ComingToLife() {
  const [index, setIndex] = useState(0);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const item = galleryItems[index];
  const count = galleryItems.length;

  const go = (next: number, focus = false) => {
    const wrapped = (next + count) % count;
    setIndex(wrapped);
    if (focus) {
      thumbsRef.current
        ?.querySelectorAll<HTMLButtonElement>("button")
        [wrapped]?.focus();
    }
  };

  const onThumbKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(index + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(index - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(count - 1, true);
    }
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-paper relative py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Story column */}
        <div className="lg:col-span-4 lg:pt-4">
          <Reveal>
            <p className="eyebrow text-blue mb-5">Follow the build</p>
          </Reveal>
          <MaskedHeading
            id="gallery-heading"
            lines={["The Haus is", "coming", "to life."]}
            className="font-display text-navy text-[clamp(2.6rem,6vw,5rem)] leading-[0.9]"
          />
          <Reveal delay={0.1}>
            <p className="text-navy/75 mt-6 text-lg leading-relaxed">
              PickleHausTT has been sharing the journey on Instagram, from the
              first announcement to construction progress, fresh court paint
              and sunsets over the site. No opening date has been announced
              yet.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ol className="mt-8 space-y-0" aria-label="What the updates have covered so far">
              {updateMilestones.map((m, i) => (
                <li key={m.id} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < updateMilestones.length - 1 && (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-7 bottom-0 left-[0.8rem] w-px",
                        m.done && updateMilestones[i + 1].done
                          ? "bg-navy/40"
                          : "bg-[repeating-linear-gradient(to_bottom,rgb(20_40_61/0.3)_0_4px,transparent_4px_8px)]",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative grid size-[1.65rem] shrink-0 place-items-center rounded-full",
                      m.done
                        ? "bg-navy text-orange"
                        : "border-navy/30 border-2 border-dashed bg-transparent",
                    )}
                  >
                    {m.done && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
                  </span>
                  <span
                    className={cn(
                      "pt-0.5 text-sm font-semibold",
                      m.done ? "text-navy" : "text-navy/75",
                    )}
                  >
                    {m.label}
                    <span className="sr-only">
                      {m.done ? " — shared" : " — not yet announced"}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-9">
            <ButtonLink
              href={business.instagram.url}
              external
              variant="solid-dark"
            >
              <InstagramIcon className="size-4" />
              See the real updates
            </ButtonLink>
          </Reveal>
        </div>

        {/* Gallery column */}
        <Reveal className="lg:col-span-8" delay={0.1} y={0}>
          <figure>
            <div className="bg-navy relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/10]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={item.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: duration.medium, ease: "easeInOut" },
                    scale: { duration: 1.4, ease: easeOutExpo },
                  }}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    placeholder="blur"
                    quality={80}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="from-navy-deep/80 pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t to-transparent" />

              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="bg-paper text-navy rounded-full px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.12em] uppercase">
                  Illustrative image
                </span>
              </div>

              <div className="absolute right-4 bottom-4 flex items-center gap-2">
                <span className="text-paper/80 mr-1 text-xs font-semibold tabular-nums">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous image"
                  className="bg-paper/15 text-paper hover:bg-paper hover:text-navy grid size-11 place-items-center rounded-full backdrop-blur transition-colors"
                >
                  <ArrowLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next image"
                  className="bg-paper/15 text-paper hover:bg-paper hover:text-navy grid size-11 place-items-center rounded-full backdrop-blur transition-colors"
                >
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </div>

            <figcaption className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8">
              <div className="min-h-[5.5rem] overflow-hidden" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: duration.short, ease: easeOutExpo }}
                  >
                    <p className="eyebrow text-blue text-[0.65rem]">
                      Update theme · {item.theme}
                    </p>
                    <p className="font-display text-navy mt-1.5 text-2xl leading-none">
                      {item.title}
                    </p>
                    <p className="text-navy/70 mt-2 max-w-xl text-sm leading-relaxed">
                      {item.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="text-navy/75 text-xs sm:max-w-[14rem] sm:text-right">
                Stock photo by{" "}
                <a
                  href={item.image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-navy underline underline-offset-2"
                >
                  {item.image.photographer}
                </a>{" "}
                on Unsplash. Not the PickleHaus site.
              </p>
            </figcaption>
          </figure>

          <div
            ref={thumbsRef}
            role="group"
            aria-label="Choose a gallery image"
            onKeyDown={onThumbKeys}
            className="mt-6 grid grid-cols-5 gap-2 sm:gap-3"
          >
            {galleryItems.map((g, i) => {
              const isActive = i === index;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-pressed={isActive}
                  aria-label={`${g.title}: ${g.theme}`}
                  tabIndex={isActive ? 0 : -1}
                  className="group relative aspect-square overflow-hidden rounded-xl sm:aspect-[4/3] sm:rounded-2xl"
                >
                  <Image
                    src={g.image.src}
                    alt=""
                    fill
                    placeholder="blur"
                    quality={70}
                    sizes="(min-width: 1024px) 12vw, 20vw"
                    className={cn(
                      "object-cover transition-[transform,filter] duration-500 group-hover:scale-110",
                      isActive ? "" : "brightness-75 grayscale-[35%]",
                    )}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="gallery-thumb-ring"
                      className="ring-orange absolute inset-0 rounded-[inherit] ring-3 ring-inset"
                      transition={selectSpring}
                    />
                  )}
                  <span className="text-paper absolute inset-x-0 bottom-0 hidden truncate bg-gradient-to-t from-black/60 to-transparent px-2 pt-4 pb-1.5 text-left text-[0.65rem] font-semibold sm:block">
                    {g.title}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-navy/75 mt-3 text-xs">
            Tip: use the arrow keys to move between images.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
