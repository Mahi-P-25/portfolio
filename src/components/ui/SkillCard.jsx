import { memo } from "react"

function SkillCard({ name, index }) {
  return (
    <div
      className="group relative px-6 py-5 rounded-xl border border-border/80 bg-card transition-all duration-500 hover:border-accent/25 hover:bg-card/60 hover:-translate-y-[3px] hover:shadow-[0_8px_30px_-12px_rgba(214,198,168,0.08)]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <span className="font-body text-sm font-medium text-foreground tracking-wide block group-hover:text-accent/90 transition-colors duration-500">
        {name}
      </span>
    </div>
  )
}

export default memo(SkillCard)