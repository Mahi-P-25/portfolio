import { memo } from "react"
import { skills } from "../../data/skills"
import SectionHeading from "../ui/SectionHeading"
import SkillCard from "../ui/SkillCard"
import Reveal from "../ui/Reveal"

function Skills() {
  return (
    <section id="skills" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeading number={2} title="Skills" />
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} name={skill.name} index={i} />
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="font-body text-sm text-muted mt-10 tracking-wide">
            Always learning. Always building.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default memo(Skills)