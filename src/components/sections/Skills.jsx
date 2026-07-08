import { motion } from "framer-motion"
import { skills } from "../../data/skills"
import SectionHeading from "../ui/SectionHeading"
import SkillCard from "../ui/SkillCard"
import Reveal from "../ui/Reveal"

export default function Skills() {
  return (
    <section id="skills" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeading number={2} title="Skills" />
        </Reveal>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <SkillCard name={skill.name} index={i} />
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.2}>
          <p className="font-body text-sm text-muted mt-10 tracking-wide">
            Always learning. Always building.
          </p>
        </Reveal>
      </div>
    </section>
  )
}