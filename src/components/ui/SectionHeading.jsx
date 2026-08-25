import { memo } from "react"
import { twMerge } from "tailwind-merge"

function SectionHeading({ number, title, className }) {
  return (
    <div className={twMerge("mb-16 md:mb-20", className)}>
      <span className="font-body text-xs tracking-[0.2em] text-muted uppercase flex items-center gap-3 mb-3">
        <span aria-hidden="true" className="inline-block w-8 h-px bg-accent/40" />
        {String(number).padStart(2, "0")}
      </span>
      <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-foreground tracking-tight">
        {title}
      </h2>
    </div>
  )
}

export default memo(SectionHeading)