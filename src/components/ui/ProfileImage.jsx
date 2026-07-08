import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useSpring } from "framer-motion"
import { LazyLoadImage } from "react-lazy-load-image-component"

function isDesktop() {
  return typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
}

export default function ProfileImage() {
  const containerRef = useRef(null)
  const [desktop, setDesktop] = useState(true)

  const springConfig = { stiffness: 260, damping: 26, mass: 0.5 }
  const scale = useSpring(1, springConfig)
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)
  const glowOpacity = useSpring(0.08, { stiffness: 180, damping: 22 })
  const floatY = useSpring(0, { stiffness: 60, damping: 15 })

  useEffect(() => {
    setDesktop(isDesktop())
  }, [])

  useEffect(() => {
    if (!desktop) return
    let start = null
    const animate = (timestamp) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      floatY.set(Math.sin(elapsed / 3000) * 2.5)
      raf = requestAnimationFrame(animate)
    }
    let raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [desktop, floatY])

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
      className="relative w-fit mx-auto md:mx-0"
    >
      {/* Spotlight behind image */}
      <motion.div
        className="absolute -inset-20 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(214, 198, 168, 0.15) 0%, transparent 65%)",
          opacity: glowOpacity,
        }}
      />

      {/* Secondary ambient glow */}
      <div className="absolute -inset-10 rounded-full pointer-events-none bg-black/20 blur-2xl" />

      {/* Floating + parallax container */}
      <motion.div
        style={{
          scale: desktop ? scale : 1,
          x: desktop ? x : 0,
          y: desktop ? floatY : 0,
        }}
        className="relative"
      >
        <div className="relative">
          {/* Ring */}
          <div className="absolute -inset-[3px] rounded-full bg-gradient-to-b from-accent/50 via-accent/25 to-accent/10" />

          {/* Outer shadow */}
          <div className="absolute -inset-5 rounded-full bg-black/40 blur-2xl -z-10" />

          {/* Glass reflection overlay */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none z-10">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent" />
            <div className="absolute -top-[1px] -left-[1px] -right-[1px] h-[40%] rounded-full bg-gradient-to-br from-white/[0.04] to-transparent" />
          </div>

          {/* Image */}
          <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden bg-accent/5 shadow-[0_0_40px_-8px_rgba(214,198,168,0.12)]">
            <LazyLoadImage
              src="/images/profile.png"
              alt="Mahi Vardhan — software engineering student"
              className="w-full h-full object-cover scale-105"
              wrapperClassName="w-full h-full"
              effect="opacity"
              placeholder={
                <div className="w-full h-full flex items-center justify-center bg-accent/10">
                  <span className="font-heading text-5xl md:text-6xl text-accent">MV</span>
                </div>
              }
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}