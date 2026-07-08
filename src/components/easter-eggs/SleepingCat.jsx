import { useEffect, useRef, useState } from "react"

export default function SleepingCat() {
  const tailRef = useRef(null)
  const catRef = useRef(null)
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    let frame
    let time = 0
    let blinkTimeout

    const animate = () => {
      time += 0.008
      if (tailRef.current) {
        const movement = Math.sin(time) * 2
        tailRef.current.setAttribute(
          "d",
          `M35 16Q${40 + movement} 8,${45 + movement} 18Q${50 + movement} 28,${55 + movement} 16`
        )
      }
      frame = requestAnimationFrame(animate)
    }

    const startTail = setTimeout(() => {
      frame = requestAnimationFrame(animate)
    }, 3000)

    const scheduleBlink = () => {
      blinkTimeout = setTimeout(() => {
        setBlink(true)
        setTimeout(() => setBlink(false), 120)
        scheduleBlink()
      }, Math.random() * 4000 + 3000)
    }
    scheduleBlink()

    const sections = document.querySelectorAll("section[id]")
    const updatePosition = () => {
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

    window.addEventListener("scroll", updatePosition, { passive: true })
    updatePosition()

    return () => {
      clearTimeout(startTail)
      clearTimeout(blinkTimeout)
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updatePosition)
    }
  }, [])

  return (
    <div
      ref={catRef}
      className="fixed bottom-6 right-6 z-50 transition-transform duration-700 ease-in-out"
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
        {blink ? (
          <>
            <rect x="14.5" y="17.5" width="3" height="1" rx="0.5" fill="white" />
            <rect x="22.5" y="17.5" width="3" height="1" rx="0.5" fill="white" />
          </>
        ) : (
          <>
            <circle cx="16" cy="18" r="1.5" fill="white" />
            <circle cx="24" cy="18" r="1.5" fill="white" />
          </>
        )}
        <path d="M18 21q2 2 4 0" stroke="white" strokeWidth="0.8" fill="none" />
        <path d="M10 12L14 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 12L26 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path
          ref={tailRef}
          d="M35 16Q40 8 45 18Q50 28 55 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}
