import { useEffect, useRef, useState, memo } from "react"
import { twMerge } from "tailwind-merge"
import { Menu, X } from "lucide-react"

const sections = [
  { id: "about", label: "About", num: "01" },
  { id: "skills", label: "Skills", num: "02" },
  { id: "projects", label: "Projects", num: "03" },
  { id: "learning", label: "Learning", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
]

function Navbar() {
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const ticking = useRef(false)
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)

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

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false)
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (menuOpen) firstLinkRef.current?.focus()
  }, [menuOpen])

  return (
    <nav
      className={twMerge(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
        scrolled || menuOpen
          ? "bg-bg/85 backdrop-blur-2xl border-b border-border/60"
          : "bg-transparent"
      )}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="font-heading text-lg text-foreground tracking-tight hover:text-accent transition-colors duration-500"
            aria-label="Back to top"
          >
            MV<span className="text-accent" aria-hidden="true">.</span>
          </a>
          <span aria-hidden="true" className="hidden lg:block w-px h-4 bg-border" />
          <span aria-hidden="true" className="hidden lg:block font-body text-[10px] uppercase tracking-[0.28em] text-muted/70 select-none">
            M.Vardhan
            <span className="ml-2 inline-block w-[3px] h-[3px] rounded-full bg-accent/70 shadow-[0_0_5px_rgba(214,198,168,0.5)] align-middle" />
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8" role="list">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              role="listitem"
              aria-current={active === s.id ? "true" : undefined}
              className={twMerge(
                "nav-link group relative font-body text-xs tracking-[0.18em] uppercase transition-colors duration-500 py-1",
                active === s.id
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              {s.num && (
                <span aria-hidden="true" className="mr-1.5 font-body text-[9px] tracking-wider text-muted/50 select-none">
                  {s.num}
                </span>
              )}
              {s.label}
              {active !== s.id && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 bg-gradient-to-r from-ion/60 via-ion/25 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              )}
              {active === s.id && (
                <span
                  aria-hidden="true"
                  className="nav-beacon absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                />
              )}
            </a>
          ))}
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          className="md:hidden p-2.5 flex items-center justify-center text-foreground hover:text-accent transition-colors duration-500"
        >
          {menuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        id="mobile-nav"
        role="list"
        className={twMerge(
          "md:hidden overflow-hidden transition-all duration-500",
          menuOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 opacity-0 invisible pointer-events-none"
        )}
      >
        <div className="px-6 pt-1 pb-4">
          {sections.map((s, i) => (
            <a
              key={s.id}
              ref={i === 0 ? firstLinkRef : undefined}
              href={`#${s.id}`}
              role="listitem"
              aria-current={active === s.id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
              className={twMerge(
                "nav-link group relative block font-body text-sm uppercase tracking-[0.18em] transition-colors duration-500 py-4",
                active === s.id
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              )}
            >
              {s.label}
              {active !== s.id && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-0 right-0 h-px origin-left scale-x-0 bg-gradient-to-r from-ion/60 via-ion/25 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              )}
              {active === s.id && (
                <span
                  aria-hidden="true"
                  className="nav-beacon absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-accent"
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default memo(Navbar)