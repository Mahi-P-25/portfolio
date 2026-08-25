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
      <div className="flex items-center gap-1.5 mb-2.5">
        <span
          aria-hidden="true"
          className="hidden sm:block w-[3px] h-[3px] rounded-full bg-muted/40 transition-all duration-500 group-hover:bg-ion/80 group-hover:shadow-[0_0_6px_rgba(88,166,255,0.6)]"
        />
        <span aria-hidden="true" className="font-body text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-muted/35 sm:text-muted/40 select-none">
          System {String(index + 1).padStart(2, "0")}
        </span>
      </div>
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
