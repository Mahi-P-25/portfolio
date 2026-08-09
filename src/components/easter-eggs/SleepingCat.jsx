import { useEffect, useRef } from "react"

const OPEN_EYES = '<circle cx="16" cy="18" r="1.5" fill="white" /><circle cx="24" cy="18" r="1.5" fill="white" />'
const CLOSED_EYES = '<rect x="14.5" y="17.5" width="3" height="1" rx="0.5" fill="white" /><rect x="22.5" y="17.5" width="3" height="1" rx="0.5" fill="white" />'

export default function SleepingCat() {
  const catRef = useRef(null)
  const eyesRef = useRef(null)
  const ticking = useRef(false)
  const blinkTimer = useRef(null)
  const paused = useRef(false)

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]")

    const updatePosition = () => {
      if (paused.current) return
      const viewportHeight = window.innerHeight
      let activeIndex = 0

      sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect()
        if (rect.top < viewportHeight * 0.5) {
          activeIndex = i
        }
      })

      if (catRef.current) {
        const total = sections.length
        const progress = total > 1 ? activeIndex / (total - 1) : 0
        const walkRange = 40
        const offset = progress * walkRange - walkRange / 2
        catRef.current.style.transform = `translateY(${offset}px)`
      }
    }

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          updatePosition()
          ticking.current = false
        })
        ticking.current = true
      }
    }

    const scheduleBlink = () => {
      const next = Math.random() * 4000 + 3000
      blinkTimer.current = setTimeout(() => {
        if (!paused.current && eyesRef.current) {
          eyesRef.current.innerHTML = CLOSED_EYES
          setTimeout(() => {
            if (eyesRef.current) eyesRef.current.innerHTML = OPEN_EYES
            scheduleBlink()
          }, 120)
        } else {
          scheduleBlink()
        }
      }, next)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    updatePosition()
    scheduleBlink()

    const observer = new IntersectionObserver(
      ([entry]) => {
        paused.current = !entry.isIntersecting
        if (entry.isIntersecting) {
          catRef.current?.classList.remove("paused")
        } else {
          catRef.current?.classList.add("paused")
        }
      },
      { threshold: 0 }
    )
    if (catRef.current) observer.observe(catRef.current)

    const onVisibility = () => {
      if (document.hidden) {
        catRef.current?.classList.add("paused")
        paused.current = true
      } else {
        catRef.current?.classList.remove("paused")
        paused.current = false
        updatePosition()
      }
    }
    document.addEventListener("visibilitychange", onVisibility)

    const mm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMotion = () => {
      catRef.current?.classList.toggle("reduce-motion", mm.matches)
    }
    mm.addEventListener("change", onMotion)
    onMotion()

    return () => {
      clearTimeout(blinkTimer.current)
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      mm.removeEventListener("change", onMotion)
    }
  }, [])

  return (
    <div
      ref={catRef}
      className="fixed bottom-6 right-6 z-50 transition-transform duration-700 ease-in-out cat-animated"
    >
      <svg
        width="64"
        height="32"
        viewBox="0 0 64 32"
        fill="none"
        className="text-muted/60"
        aria-hidden="true"
      >
        <ellipse cx="20" cy="22" rx="16" ry="10" fill="currentColor" />
        <g ref={eyesRef}>{OPEN_EYES}</g>
        <path d="M18 21q2 2 4 0" stroke="white" strokeWidth="0.8" fill="none" />
        <path d="M10 12L14 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 12L26 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <g className="tail-group">
          <path
            d="M35 16Q40 8 45 18Q50 28 55 16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  )
}
