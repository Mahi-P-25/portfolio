import { memo } from "react"
import { profile } from "../../data/profile"
import SectionHeading from "../ui/SectionHeading"
import Reveal from "../ui/Reveal"

function About() {
  return (
    <section id="about" className="py-section-mobile md:py-section relative">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p aria-hidden="true" className="font-body text-[9px] tracking-[0.3em] uppercase text-muted/50 mb-3 select-none">
            Personnel Dossier
          </p>
          <SectionHeading number={1} title="About" />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-14 md:gap-24">
          <Reveal delay={0.1} direction="left">
            <div className="space-y-7 md:border-l md:border-ion/15 md:pl-6">
              {profile.about.split("\n\n").map((paragraph, i) => (
                <p
                  key={i}
                  className="font-body text-base md:text-lg leading-relaxed text-foreground/90 max-w-prose"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} direction="right">
            <div className="flex flex-col gap-5">
              <div className="relative rounded-2xl border border-border/80 bg-card p-8 md:p-10 hover:border-accent/15 transition-all duration-300">
                <span aria-hidden="true" className="absolute left-0 top-0 w-3 h-3 border-l border-t border-accent/25 rounded-tl-2xl hidden md:block" />
                <span className="font-body text-xs tracking-[0.15em] uppercase text-muted block mb-3">
                  Education
                </span>
                <p className="font-body text-base text-foreground/90 leading-relaxed">
                  {profile.education}
                </p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-card/50 p-8 md:p-10 relative overflow-hidden hover:border-accent/15 transition-all duration-300">
                <span aria-hidden="true" className="absolute left-0 top-0 w-3 h-3 border-l border-t border-accent/25 rounded-tl-2xl hidden md:block" />
                <span className="font-body text-xs tracking-[0.15em] uppercase text-muted block mb-3">
                  When I'm not coding
                </span>
                <p className="font-body text-base text-foreground/90 leading-relaxed">
                  You'll find me watching Formula 1, drinking coffee, or
                  spending time with cats.
                </p>

              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default memo(About)