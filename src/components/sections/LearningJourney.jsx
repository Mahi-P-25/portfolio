import { memo } from "react"
import SectionHeading from "../ui/SectionHeading"
import Reveal from "../ui/Reveal"

const milestones = [
  {
    period: "2025",
    title: "Started B.Tech at VIT-AP",
    description:
      "Began my journey in Electronics and Communication Engineering while exploring programming alongside my coursework.",
  },
  {
    period: "2025",
    title: "Started learning programming",
    description:
      "Started with Python, then expanded into Java and web development by building small projects and learning through practice.",
  },
  {
    period: "2026",
    title: "Built my first portfolio",
    description:
      "Designed and developed this portfolio to showcase my projects, learning journey, and growth as an aspiring software engineer.",
  },
  {
    period: "Present",
    title: "Building projects & growing as a developer",
    description:
      "Continuously improving my skills through personal projects, exploring modern web development, and sharing my work on GitHub.",
  },
]

function LearningJourney() {
  return (
    <section id="learning" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeading number={5} title="Learning Journey" />
        </Reveal>

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px hidden md:block">
            <div aria-hidden="true" className="absolute inset-y-0 left-[-1px] w-[3px] rounded-full bg-accent/[0.06] blur-sm" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
            <div aria-hidden="true" className="journey-glint absolute inset-x-[-1px] top-0 h-10 w-[3px] rounded-full bg-accent/50 shadow-[0_0_8px_rgba(214,198,168,0.5)]" />
          </div>

          <div className="space-y-12 md:space-y-16">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="relative md:pl-14">
                  <div
                    className={`hidden md:flex absolute left-0 top-1 w-10 h-10 rounded-full border items-center justify-center ${
                      i === milestones.length - 1
                        ? "border-accent/30 bg-accent/[0.04]"
                        : "border-border/80 bg-card"
                    }`}
                  >
                    <div
                      className={`milestone-node w-2.5 h-2.5 rounded-full bg-accent ${
                        i === milestones.length - 1
                          ? "shadow-[0_0_12px_rgba(214,198,168,0.7)]"
                          : ""
                      }`}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-body text-xs tracking-[0.2em] uppercase text-accent/80">
                      {m.period}
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl text-foreground mt-2">
                      {m.title}
                    </h3>
                    <p className="font-body text-base text-muted leading-relaxed max-w-prose mt-2">
                      {m.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(LearningJourney)