import { useEffect, useRef, useState, memo } from "react"
import { twMerge } from "tailwind-merge"

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "learning", label: "Learning" },
  { id: "contact", label: "Contact" },
]

function Navbar() {
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const ticking = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100)
    }

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          onScroll()
          ticking.current = false
        })
        ticking.current = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-200px 0px -50% 0px" }
    )

    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className={twMerge(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
        scrolled
          ? "bg-bg/85 backdrop-blur-2xl border-b border-border/60"
          : "bg-transparent"
      )}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#hero"
          className="font-heading text-lg text-foreground tracking-tight hover:text-accent transition-colors duration-500"
          aria-label="Back to top"
        >
          MV
        </a>
        <div className="hidden md:flex items-center gap-8" role="list">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              role="listitem"
              aria-current={active === s.id ? "true" : undefined}
              className={twMerge(
                "relative font-body text-xs tracking-[0.15em] uppercase transition-all duration-500 py-1",
                active === s.id
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              {s.label}
              {active === s.id && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
              )}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default memo(Navbar)