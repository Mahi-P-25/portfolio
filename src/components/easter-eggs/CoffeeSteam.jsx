import { useEffect, useRef } from "react"

export default function CoffeeSteam() {
  const svgRef = useRef(null)
  const paused = useRef(false)

  useEffect(() => {
    const el = svgRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        paused.current = !entry.isIntersecting
        el.classList.toggle("paused", !entry.isIntersecting)
      },
      { threshold: 0 }
    )
    observer.observe(el)

    const onVisibility = () => {
      el.classList.toggle("paused", document.hidden)
      paused.current = document.hidden
    }
    document.addEventListener("visibilitychange", onVisibility)

    const mm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMotion = () => {
      el.classList.toggle("reduce-motion", mm.matches)
    }
    mm.addEventListener("change", onMotion)
    onMotion()

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      mm.removeEventListener("change", onMotion)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      className="text-accent/30 steam-animated"
      aria-hidden="true"
    >
      <path
        d="M8 22Q8 14 8 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        className="steam-path"
      />
      <path
        d="M16 22Q16 14 16 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        className="steam-path steam-path-2"
      />
      <path
        d="M24 22Q24 14 24 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        className="steam-path steam-path-3"
      />
    </svg>
  )
}