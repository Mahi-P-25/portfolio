function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative max-w-6xl mx-auto px-6 md:px-10">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
      <span className="absolute left-1/2 top-[-1.5px] -translate-x-1/2 w-1 h-1 rounded-full bg-accent/30 shadow-[0_0_6px_rgba(214,198,168,0.35)]" />
    </div>
  )
}

export default SectionDivider
