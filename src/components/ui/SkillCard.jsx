import { memo } from "react"
import { motion } from "framer-motion"

function SkillCard({ name, category, index }) {
  return (
    <motion.div
      className="skill-card group relative px-6 py-5 rounded-xl border border-border/80 bg-card transition-colors duration-500 hover:border-accent/25 hover:bg-card/60"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        aria-hidden="true"
        className="absolute right-4 top-3 font-body text-[10px] tracking-[0.2em] text-muted/40 select-none"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="font-body text-sm font-medium text-foreground tracking-wide block group-hover:text-accent/90 transition-colors duration-500">
        {name}
      </span>
      <span className="font-body text-[10px] uppercase tracking-[0.2em] text-muted/60 block mt-1.5">
        {category}
      </span>
    </motion.div>
  )
}

export default memo(SkillCard)
