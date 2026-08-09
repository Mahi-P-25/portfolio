import { memo } from "react"
import SectionHeading from "../ui/SectionHeading"
import Reveal from "../ui/Reveal"

const focusItems = [
  "Building meaningful software projects",
  "Improving problem-solving skills",
  "Learning through consistent practice",
]

function CurrentFocus() {
  return (
    <section id="focus" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeading number={3} title="Current Focus" />
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-6">
            {focusItems.map((item) => (
              <li key={item} className="flex items-start gap-5">
                <span className="mt-3 w-2 h-2 rounded-full bg-accent/70 shrink-0" />
                <span className="font-body text-lg md:text-xl text-foreground/90 leading-relaxed tracking-wide">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default memo(CurrentFocus)