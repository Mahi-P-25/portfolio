import { memo } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { skills } from "../../data/skills"
import SectionHeading from "../ui/SectionHeading"
import SkillCard from "../ui/SkillCard"
import Reveal from "../ui/Reveal"

function Skills() {
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p aria-hidden="true" className="font-body text-[9px] tracking-[0.3em] uppercase text-muted/50 mb-3 select-none">
            System // Technology
          </p>
          <SectionHeading number={2} title="Skills" />
        </Reveal>

        <motion.div
          aria-hidden="true"
          initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
          whileInView={reduce ? { opacity: 1 } : { scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="origin-left h-px w-full bg-gradient-to-r from-ion/25 via-border/60 to-transparent -mt-8 mb-10 md:-mt-10 md:mb-12"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} name={skill.name} category={skill.category} index={i} />
          ))}
        </div>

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