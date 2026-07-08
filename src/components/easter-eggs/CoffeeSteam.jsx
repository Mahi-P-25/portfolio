import { useEffect, useRef } from "react"

export default function CoffeeSteam() {
  const svgRef = useRef(null)

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll("path")
    if (!paths) return
    let frame
    let time = 0

    const animate = () => {
      time += 0.015
      paths.forEach((path, i) => {
        const offset = Math.sin(time + i * 1.5) * 1.2
        path.setAttribute(
          "d",
          `M${8 + i * 6} 20Q${8 + i * 6 + offset} 14,${8 + i * 6} 8Q${8 + i * 6 - offset} 2,${8 + i * 6} -2`
        )
      })
      frame = requestAnimationFrame(animate)
    }

    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(animate)
    }, 2000)

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      width="32"
      height="24"
      viewBox="0 0 32 24"
      fill="none"
      className="text-accent/30"
      aria-hidden="true"
    >
      <path
        d="M8 20Q8 14 8 8Q8 2 8 -2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M14 20Q14 14 14 8Q14 2 14 -2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      <path
        d="M20 20Q20 14 20 8Q20 2 20 -2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
    </svg>
  )
}