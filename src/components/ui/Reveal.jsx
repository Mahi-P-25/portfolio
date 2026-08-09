import { motion } from "framer-motion"

import { useMemo } from "react"

export default function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.8,
  distance = 24,
  once = true,
}) {
  const variants = useMemo(() => ({
    hidden: {
      opacity: 0,
      y: direction === "up" ? distance : direction === "down" ? -distance : 0,
      x: direction === "left" ? distance : direction === "right" ? -distance : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        delay,
        ease: [0.45, 0.05, 0.2, 1],
      },
    },
  }), [direction, distance, duration, delay])

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  )
}