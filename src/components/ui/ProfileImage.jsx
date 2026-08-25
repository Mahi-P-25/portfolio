import { useRef, useState, useEffect, useCallback, memo } from "react"
import { motion, useSpring } from "framer-motion"

function isDesktop() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
}

function ProfileImage() {
  const containerRef = useRef(null)
  const [desktop, setDesktop] = useState(true)

  const springConfig = { stiffness: 260, damping: 26, mass: 0.5 }
  const scale = useSpring(1, springConfig)
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)
  const glowOpacity = useSpring(0.08, { stiffness: 180, damping: 22 })

  useEffect(() => {
    setDesktop(isDesktop())
  }, [])

  const handleMouseMove = useCallback(
    (e) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (e.clientX - centerX) / (rect.width / 2)
      const deltaY = (e.clientY - centerY) / (rect.height / 2)
      x.set(deltaX * 4)
      y.set(deltaY * 4)
      glowOpacity.set(0.18)
    },
    [x, y, glowOpacity]
  )

  const handleMouseEnter = useCallback(() => {
    scale.set(1.02)
    glowOpacity.set(0.18)
  }, [scale, glowOpacity])

  const handleMouseLeave = useCallback(() => {
    scale.set(1)
    x.set(0)
    y.set(0)
    glowOpacity.set(0.08)
  }, [scale, x, y, glowOpacity])

  return (
    <div
      ref={containerRef}
      onMouseMove={desktop ? handleMouseMove : undefined}
      onMouseEnter={desktop ? handleMouseEnter : undefined}
      onMouseLeave={desktop ? handleMouseLeave : undefined}
      className={`relative w-fit mx-auto md:mx-0 ${desktop ? "animate-float" : ""}`}
    >
      <motion.div
        className="absolute -inset-20 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(214, 198, 168, 0.15) 0%, transparent 65%)",
          opacity: glowOpacity,
        }}
      />

      <div className="absolute -inset-10 rounded-full pointer-events-none bg-black/20 blur-md" />

      <motion.div
        style={{
          scale: desktop ? scale : 1,
          x: desktop ? x : 0,
          y: desktop ? y : 0,
        }}
        className="relative"
      >
      <div className="relative">
        <div className="absolute -inset-[3px] rounded-full bg-gradient-to-b from-accent/50 via-accent/25 to-ion/20" />

        {/* Orbital trajectory: hairline dashed path with a slow satellite */}
        <div aria-hidden="true" className="absolute -inset-7 pointer-events-none">
          <svg
            className="orbit-ring absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            fill="none"
          >
            <circle
              cx="50"
              cy="50"
              r="49.5"
              stroke="rgba(214, 198, 168, 0.16)"
              strokeWidth="0.25"
              strokeDasharray="0.5 2.5"
            />
          </svg>
          <div className="orbit-satellite absolute inset-0">
            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[3px] h-[3px] rounded-full bg-accent/80 shadow-[0_0_6px_rgba(214,198,168,0.6)]" />
          </div>
        </div>

        <div className="absolute -inset-5 rounded-full bg-black/40 blur-md -z-10" />

          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none z-10">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent" />
            <div className="absolute -top-[1px] -left-[1px] -right-[1px] h-[40%] rounded-full bg-gradient-to-br from-white/[0.04] to-transparent" />
          </div>

          <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden bg-accent/5 shadow-[0_0_25px_-8px_rgba(214,198,168,0.12)]">
            <picture>
              <source srcSet="/images/profile.webp" type="image/webp" />
              <img
                src="/images/profile.png"
                alt="Mahi Vardhan — software engineering student"
                className="w-full h-full object-cover scale-105"
                loading="lazy"
                width="192"
                height="192"
              />
            </picture>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default memo(ProfileImage)