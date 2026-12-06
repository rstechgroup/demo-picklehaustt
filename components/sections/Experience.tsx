"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { experiencePillars } from "@/data/content";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo } from "@/lib/motion";
import { MaskedHeading, Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const [active, setActive] = useState(experiencePillars[0].id);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-navy text-paper court-grid relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-orange mb-5">The PickleHaus experience</p>
            </Reveal>
            <MaskedHeading
              id="experience-heading"
              lines={["More than", "a game."]}
              className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.88]"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="text-ice/80 text-lg leading-relaxed">
              Built around the energy of the game and the people who play it.
              PickleHausTT is shaping an indoor club where the rally is only
              half the story.
            </p>
          </Reveal>
        </div>

        {/* Desktop: expanding editorial panels. Mobile: stacked cards. */}
        <div className="flex flex-col gap-4 lg:h-[38rem] lg:flex-row">
          {experiencePillars.map((pillar, i) => {
            const isActive = active === pillar.id;
            return (
              <motion.article
                key={pillar.id}
                aria-labelledby={`pillar-${pillar.id}`}
                className="group relative min-h-[26rem] overflow-hidden rounded-[1.75rem] lg:min-h-0 lg:min-w-0"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                animate={{ flexGrow: isActive ? 1.9 : 1 }}
                transition={{
                  flexGrow: { duration: duration.long, ease: easeOutExpo },
                  default: { duration: duration.long, ease: easeOutExpo, delay: i * 0.1 },
                }}
                style={{ flexBasis: 0 }}
                onMouseEnter={() => setActive(pillar.id)}
                onFocusCapture={() => setActive(pillar.id)}
              >
                <Image
                  src={pillar.image.src}
                  alt={pillar.image.alt}
                  fill
                  placeholder="blur"
                  quality={70}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={cn(
                    "object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive ? "lg:scale-105" : "lg:scale-115",
                  )}
                />
                <div
                  className={cn(
                    "from-navy-deep via-navy-deep/60 absolute inset-0 bg-gradient-to-t to-transparent transition-opacity duration-700",
                    isActive ? "lg:opacity-90" : "lg:opacity-100",
                  )}
                />
                <div
                  className={cn(
                    "bg-navy-deep/40 absolute inset-0 hidden transition-opacity duration-700 lg:block",
                    isActive ? "opacity-0" : "opacity-100",
                  )}
                />

                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-ice/70 text-sm">
                      {pillar.index}
                    </span>
                    <span className="text-paper/60 bg-navy-deep/40 rounded-full px-2.5 py-1 text-[0.62rem] backdrop-blur-sm">
                      Illustrative photo
                    </span>
                  </div>

                  <div>
                    <h3
                      id={`pillar-${pillar.id}`}
                      className={cn(
                        "font-display text-[clamp(2.4rem,9vw,4rem)] leading-none transition-[font-size] duration-500 ease-out",
                        isActive
                          ? "lg:text-[2.6rem] xl:text-[3.4rem]"
                          : "lg:text-[1.55rem] xl:text-[2rem]",
                      )}
                    >
                      <button
                        type="button"
                        className="text-left lg:cursor-default"
                        aria-expanded={isActive}
                        aria-controls={`pillar-body-${pillar.id}`}
                        onClick={() => setActive(pillar.id)}
                      >
                        {pillar.title}
                      </button>
                    </h3>
                    <p className="text-orange mt-3 font-semibold">{pillar.kicker}</p>

                    {/* Always visible on mobile; revealed on the active panel on desktop */}
                    <div id={`pillar-body-${pillar.id}`} className="lg:hidden">
                      <p className="text-ice/85 mt-3 max-w-xl leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                    <div className="hidden lg:block">
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key="body"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: duration.medium, ease: easeOutExpo }}
                            className="overflow-hidden"
                          >
                            <p className="text-ice/85 mt-3 max-w-md leading-relaxed">
                              {pillar.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-ice/60 max-w-xl text-sm">
            Facilities, programmes and memberships are PickleHausTT’s to
            announce. Follow along for the details as they’re revealed.
          </p>
          <a
            href="#gallery"
            className="text-paper hover:text-orange inline-flex items-center gap-2 text-sm font-semibold transition-colors"
          >
            See the build so far
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
