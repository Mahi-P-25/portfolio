import { useEffect, useMemo, useRef, memo } from "react"

function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const LAYERS = [
  { id: "dust", count: 18, radius: [2.2, 3.4], opacity: [0.05, 0.11], seed: 7309, driftX: "-14px", driftY: "9px", duration: "300s", parallax: -0.015 },
  { id: "deep", count: 90, radius: [0.35, 0.7], opacity: [0.18, 0.45], seed: 1207, driftX: "-8px", driftY: "5px", duration: "260s", parallax: -0.02 },
  { id: "mid", count: 50, radius: [0.5, 1.0], opacity: [0.3, 0.7], seed: 4213, driftX: "12px", driftY: "-9px", duration: "190s", parallax: -0.05 },
  { id: "near", count: 20, radius: [0.8, 1.4], opacity: [0.5, 0.95], seed: 9011, driftX: "18px", driftY: "-13px", duration: "150s", parallax: -0.09 },
]

// Distant star clusters + long-exposure drift streaks. Computed once at module
// scope with a dedicated seed so the main field sequence is never disturbed.
const DEEP_EXTRAS = (() => {
  const rand = mulberry32(31337)
  const clusters = [
    { x: 210, y: 260, spread: 55, count: 7 },
    { x: 720, y: 620, spread: 65, count: 7 },
    { x: 520, y: 140, spread: 40, count: 4 },
  ]
  const stars = clusters.flatMap(({ x, y, spread, count }) =>
    Array.from({ length: count }, () => ({
      // Triangular distribution keeps members loosely gathered, not gridded.
      cx: Math.round((x + (rand() + rand() - 1) * spread) * 10) / 10,
      cy: Math.round((y + (rand() + rand() - 1) * spread) * 10) / 10,
      r: 0.3 + rand() * 0.3,
      o: Number((0.14 + rand() * 0.24).toFixed(2)),
    }))
  )
  const streaks = [
    { x1: 120, y1: 340, len: 62, dy: 2 },
    { x1: 640, y1: 180, len: 48, dy: -2 },
    { x1: 420, y1: 800, len: 74, dy: 2 },
    { x1: 850, y1: 480, len: 44, dy: -1 },
  ].map(({ x1, y1, len, dy }) => ({
    x1,
    y1,
    x2: x1 + len,
    y2: y1 + dy,
    o: Number((0.04 + rand() * 0.04).toFixed(3)),
  }))
  return { stars, streaks }
})()

// Deterministic tint assignment. Uses a SEPARATE seeded stream so decorative
// values never shift the positional sequence — the star layout stays stable.
function pickTint(t) {
  if (t < 0.12) return "#A8D4FF"
  if (t < 0.2) return "#EBDFC6"
  return "#F5F8FF"
}

function generateStars({ count, radius, opacity, seed }) {
  const rand = mulberry32(seed)
  const decor = mulberry32(seed ^ 0x5f356495)
  return Array.from({ length: count }, () => ({
    x: Math.round(rand() * 1000 * 10) / 10,
    y: Math.round(rand() * 1000 * 10) / 10,
    r: radius[0] + rand() * (radius[1] - radius[0]),
    o: Number((opacity[0] + rand() * (opacity[1] - opacity[0])).toFixed(2)),
    tint: pickTint(decor()),
    // A few brighter stars gain a soft halo; larger-radius layers only.
    halo: radius[1] >= 1.0 && decor() > 0.93,
  }))
}

function StarLayer({ config }) {
  const stars = useMemo(() => generateStars(config), [config])
  const twinkleClass = config.id === "near" ? "star-layer star-layer--twinkle" : "star-layer"

  const layerStyle = {
    "--drift-x": config.driftX,
    "--drift-y": config.driftY,
    "--drift-duration": config.duration,
  }

  return (
    <div
      className="absolute inset-0"
      style={{ transform: "translate3d(0, calc(var(--scroll-depth, 0) * " + config.parallax + "), 0)" }}
      aria-hidden="true"
    >
      <div className={twinkleClass} style={layerStyle}>
        <svg
          className="absolute w-full h-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
        >
          {config.id === "deep" && (
            <g>
              {DEEP_EXTRAS.streaks.map((s, i) => (
                <line
                  key={`streak-${i}`}
                  x1={s.x1}
                  y1={s.y1}
                  x2={s.x2}
                  y2={s.y2}
                  stroke="#C9DDF5"
                  strokeWidth="0.5"
                  strokeLinecap="round"
                  opacity={s.o}
                />
              ))}
              {DEEP_EXTRAS.stars.map((s, i) => (
                <circle key={`cluster-${i}`} cx={s.cx} cy={s.cy} r={s.r} fill="#DCE8FA" opacity={s.o} />
              ))}
            </g>
          )}
          {stars.map((star, i) => (
            <g key={i}>
              {star.halo && (
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={star.r * 3}
                  fill={star.tint}
                  opacity={star.o * 0.22}
                />
              )}
              <circle
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill={star.tint}
                opacity={star.o}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function isFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

function Starfield() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!rootRef.current || prefersReducedMotion() || !isFinePointer()) return

    let rafId = null
    let lastApplied = -1

    const applyScrollDepth = () => {
      rafId = null
      // Clamp so displacement stays subtle no matter how far the page scrolls.
      const depth = Math.min(window.scrollY, window.innerHeight * 2)
      if (depth === lastApplied || !rootRef.current) return
      lastApplied = depth
      rootRef.current.style.setProperty("--scroll-depth", `${depth}px`)
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(applyScrollDepth)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      {/* Distant nebulae: static gradients, painted once */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 30% at 72% 52%, rgba(46, 58, 120, 0.07), transparent), radial-gradient(ellipse 34% 26% at 18% 68%, rgba(214, 198, 168, 0.035), transparent)",
        }}
      />
      {LAYERS.map((config) => (
        <StarLayer key={config.id} config={config} />
      ))}
    </div>
  )
}

export default memo(Starfield)
