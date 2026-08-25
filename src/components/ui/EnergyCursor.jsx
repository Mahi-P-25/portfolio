import { useEffect, useState, memo } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

function isCursorSupported() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

const INTERACTIVE_SELECTOR = "a, button, [role='button'], summary"

function EnergyCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [interactive, setInteractive] = useState(false)

  // Core follows the pointer closely; the blade trails behind on softer springs.
  const coreX = useMotionValue(-100)
  const coreY = useMotionValue(-100)
  const bladeX = useSpring(coreX, { stiffness: 380, damping: 32, mass: 0.6 })
  const bladeY = useSpring(coreY, { stiffness: 380, damping: 32, mass: 0.6 })
  const bladeAngle = useSpring(90, { stiffness: 300, damping: 28 })
  const speed = useSpring(0, { stiffness: 220, damping: 26 })

  const bladeStretch = useTransform(speed, [0, 1.4], [0.4, 1.35])
  const bladeOpacity = useTransform(speed, [0, 0.25], [0.35, 1])

  // Smooth ion -> champagne transition instead of an abrupt class swap.
  const goldMix = useSpring(0, { stiffness: 260, damping: 30 })

  useEffect(() => {
    goldMix.set(interactive ? 1 : 0)
  }, [interactive, goldMix])

  const goldBladeOpacity = useTransform([bladeOpacity, goldMix], ([o, g]) => o * g)

  useEffect(() => {
    setEnabled(isCursorSupported())
  }, [])

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add("has-energy-cursor")

    let lastX = null
    let lastY = null
    let lastTime = null
    let idleTimer = null

    const handleMouseMove = (e) => {
      coreX.set(e.clientX)
      coreY.set(e.clientY)

      if (lastX !== null && lastTime !== null) {
        const dx = e.clientX - lastX
        const dy = e.clientY - lastY
        if (dx !== 0 || dy !== 0) {
          // atan2 gives screen angle; +90deg aligns the vertical blade with motion.
          bladeAngle.set((Math.atan2(dy, dx) * 180) / Math.PI + 90)
          const pxPerMs = Math.hypot(dx, dy) / Math.max(1, e.timeStamp - lastTime)
          speed.set(Math.min(pxPerMs * 3, 2))
        }
      }
      lastX = e.clientX
      lastY = e.clientY
      lastTime = e.timeStamp

      setVisible(true)

      // Fade the trail out shortly after the pointer comes to rest.
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => speed.set(0), 90)
    }

    const handleMouseOver = (e) => {
      setInteractive(Boolean(e.target.closest?.(INTERACTIVE_SELECTOR)))
    }

    const handleDocLeave = () => {
      clearTimeout(idleTimer)
      speed.set(0)
      setVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    document.addEventListener("mouseover", handleMouseOver, { passive: true })
    document.documentElement.addEventListener("mouseleave", handleDocLeave)

    return () => {
      document.documentElement.classList.remove("has-energy-cursor")
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseover", handleMouseOver)
      document.documentElement.removeEventListener("mouseleave", handleDocLeave)
      clearTimeout(idleTimer)
    }
  }, [enabled, coreX, coreY, bladeAngle, speed])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[10000] pointer-events-none"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Energy trail blade: ion base crossfading to champagne on target lock */}
      <motion.div
        className="energy-cursor-blade absolute top-0 left-0 w-[3px] h-7 rounded-full"
        style={{
          x: bladeX,
          y: bladeY,
          rotate: bladeAngle,
          scaleY: bladeStretch,
          opacity: bladeOpacity,
          marginLeft: "-1.5px",
          marginTop: "-14px",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="energy-cursor-blade energy-cursor-blade--gold absolute top-0 left-0 w-[3px] h-7 rounded-full"
        style={{
          x: bladeX,
          y: bladeY,
          rotate: bladeAngle,
          scaleY: bladeStretch,
          opacity: goldBladeOpacity,
          marginLeft: "-1.5px",
          marginTop: "-14px",
        }}
      />

      {/* Bright cursor core: white-blue with champagne lock state */}
      <motion.div
        className="energy-cursor-core absolute top-0 left-0 w-1.5 h-1.5 rounded-full"
        animate={{ scale: interactive ? 2.1 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        style={{
          x: coreX,
          y: coreY,
          marginLeft: "-3px",
          marginTop: "-3px",
        }}
      />
      <motion.div
        aria-hidden="true"
        className="energy-cursor-core energy-cursor-core--gold absolute top-0 left-0 w-1.5 h-1.5 rounded-full"
        animate={{ scale: interactive ? 2.1 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        style={{
          x: coreX,
          y: coreY,
          opacity: goldMix,
          marginLeft: "-3px",
          marginTop: "-3px",
        }}
      />
    </div>
  )
}

export default memo(EnergyCursor)
