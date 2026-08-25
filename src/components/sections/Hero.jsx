import { memo } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { profile } from "../../data/profile"
import ProfileImage from "../ui/ProfileImage"
import Button from "../ui/Button"

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const EASE_OUT = [0.22, 1, 0.36, 1]

function buildVariants(reduce) {
  if (reduce) {
    return {
      container: { hidden: {}, visible: {} },
      media: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4 } },
      },
      item: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4 } },
      },
      title: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4 } },
      },
      atmosphere: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } },
      },
    }
  }

  return {
    // Command-deck boot: subject first, identity follows, CTAs last (~1.7s).
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } },
    },
    media: {
      hidden: { opacity: 0, y: 14, scale: 0.97, filter: "brightness(0.7)" },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "brightness(1)",
        transition: { duration: 0.9, ease: EASE_OUT },
      },
    },
    item: {
      hidden: { opacity: 0, y: 16 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
    },
    title: {
      hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.9, ease: EASE_OUT },
      },
    },
    atmosphere: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 1.0, delay: 1.2 } },
    },
  }
}

function Hero() {
  const reduce = useReducedMotion()
  const variants = buildVariants(reduce)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 md:pt-32 pb-28 md:pb-32"
    >
      {/* Distant energy horizon */}
      <motion.div
        aria-hidden="true"
        variants={variants.atmosphere}
        initial="hidden"
        animate="visible"
        className="pointer-events-none absolute bottom-0 inset-x-0"
      >
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="absolute bottom-[-1px] left-1/2 -translate-x-1/2 w-2/3 h-[3px] rounded-full bg-[rgba(255,255,255,0.09)] blur-md" />
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[rgba(255,255,255,0.03)] to-transparent" />
      </motion.div>

      {/* Command-deck atmosphere: faint neutral lift behind the identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full bg-[rgba(255,255,255,0.028)] blur-[100px]"
      />

      {/* System readout: one-shot activation on the upper technical line */}
      <div
        aria-hidden="true"
        className="sys-activate pointer-events-none absolute inset-x-0 top-[7.25rem] hidden lg:block"
      >
        <div className="max-w-6xl mx-auto px-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ion/15" />
          <span className="sys-dot w-[3px] h-[3px] rounded-full bg-accent/80 shadow-[0_0_6px_rgba(190,38,44,0.55)]" />
          <span className="font-body text-[9px] tracking-[0.3em] uppercase text-muted/60 select-none">
            System // Online
          </span>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 w-full">
        {/* Command-deck frame markers */}
        <span aria-hidden="true" className="hero-frame-corner pointer-events-none absolute left-2 top-2 hidden md:block w-4 h-4 border-l border-t border-accent/20" />
        <span aria-hidden="true" className="hero-frame-corner pointer-events-none absolute right-2 top-2 hidden md:block w-4 h-4 border-r border-t border-accent/20" />
        <span aria-hidden="true" className="hero-frame-corner pointer-events-none absolute bottom-2 left-2 hidden md:block w-4 h-4 border-b border-l border-accent/20" />
        <span aria-hidden="true" className="hero-frame-corner pointer-events-none absolute bottom-2 right-2 hidden md:block w-4 h-4 border-b border-r border-accent/20" />

        <motion.div
          variants={variants.container}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-5 gap-12 md:gap-20 items-center"
        >
          <motion.div
            variants={variants.media}
            className="md:col-span-2 justify-self-center md:justify-self-start"
          >
            <ProfileImage />
          </motion.div>

          <div className="md:col-span-3 space-y-8 md:space-y-9 text-center md:text-left">
            <motion.div variants={variants.item}>
              <p aria-hidden="true" className="hidden lg:block font-body text-[9px] tracking-[0.32em] uppercase text-muted/40 select-none mb-4">
                Personnel // MV-01
              </p>
              <p className="font-body text-[11px] md:text-xs tracking-[0.35em] uppercase text-muted select-none">
                Developer <span className="text-accent/60" aria-hidden="true">·</span> Engineer{" "}
                <span className="text-accent/60" aria-hidden="true">·</span> Builder
              </p>
            </motion.div>

            <motion.h1
              variants={variants.title}
              className="hero-title hero-title--sweep font-heading text-5xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.02] tracking-tight"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              variants={variants.item}
              aria-hidden="true"
              className="h-px w-16 bg-gradient-to-r from-accent/50 to-transparent mx-auto md:mx-0"
            />

            <motion.p
              variants={variants.item}
              className="font-body text-sm md:text-base leading-relaxed text-accent/80 max-w-prose mx-auto md:mx-0 tracking-wide"
            >
              {profile.role}
            </motion.p>

            <motion.p
              variants={variants.item}
              className="font-body text-base md:text-lg leading-relaxed text-muted max-w-[60ch] mx-auto md:mx-0"
            >
              Building software through curiosity, consistency, and real-world projects.
            </motion.p>

            <motion.div
              variants={variants.item}
              className="flex flex-wrap gap-4 justify-center md:justify-start pt-8"
              role="group"
              aria-label="Call to action"
            >
              <Button
                as="a"
                href="#projects"
                variant="primary"
                size="md"
                className="group border-accent/25 hover:border-accent/40 shadow-[0_10px_34px_-12px_rgba(190,38,44,0.28)] hover:shadow-[0_14px_44px_-12px_rgba(190,38,44,0.45)]"
              >
                Explore My Work
                <span className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Button>
              <Button
                as="a"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
                aria-label="Visit GitHub profile"
                className="hover:bg-ion/10 hover:border-ion/40 hover:shadow-[0_10px_30px_-14px_rgba(195,52,58,0.32)]"
              >
                <GithubIcon size={16} aria-hidden="true" />
                GitHub
              </Button>
              <Button
                as="a"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
                aria-label="Visit LinkedIn profile"
                className="hover:bg-ion/10 hover:border-ion/40 hover:shadow-[0_10px_30px_-14px_rgba(195,52,58,0.32)]"
              >
                <LinkedinIcon size={16} aria-hidden="true" />
                LinkedIn
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        variants={variants.atmosphere}
        initial="hidden"
        animate="visible"
        href="#about"
        aria-label="Scroll to about section"
        className="group absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-muted hover:text-foreground transition-colors duration-500"
      >
        <span className="font-body text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span aria-hidden="true" className="relative block w-px h-10 overflow-hidden bg-foreground/10">
          <span className="scroll-glint absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-ion/70 to-transparent" />
        </span>
      </motion.a>
    </section>
  )
}

export default memo(Hero)
