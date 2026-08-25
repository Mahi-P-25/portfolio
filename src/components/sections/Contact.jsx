import { memo } from "react"
import { Mail } from "lucide-react"
import { profile } from "../../data/profile"
import SectionHeading from "../ui/SectionHeading"
import Button from "../ui/Button"
import Reveal from "../ui/Reveal"
import CoffeeSteam from "../easter-eggs/CoffeeSteam"

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-section-mobile md:py-section relative">
      <div className="max-w-2xl mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <SectionHeading number={6} title="Contact" className="flex flex-col items-center" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-body text-base md:text-lg text-muted leading-relaxed max-w-prose mx-auto">
            I'm always open to connecting with fellow developers, mentors, and
            anyone who shares similar interests. Feel free to reach out.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="flex flex-col items-center gap-8 mt-12 mb-10" aria-hidden="true">
            <span className="block w-px h-10 bg-gradient-to-b from-ion/30 to-transparent" />
            <span className="font-body text-[10px] tracking-[0.32em] uppercase text-muted/60 select-none">
              Establish Connection
            </span>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-center gap-4">
          <Reveal delay={0.2}>
            <Button
              as="a"
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="hover:bg-ion/10 hover:border-ion/40 hover:shadow-[0_10px_30px_-14px_rgba(220,207,184,0.32)]"
            >
              <GithubIcon size={18} />
              GitHub
            </Button>
          </Reveal>
          <Reveal delay={0.25}>
            <Button
              as="a"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="hover:bg-ion/10 hover:border-ion/40 hover:shadow-[0_10px_30px_-14px_rgba(220,207,184,0.32)]"
            >
              <LinkedinIcon size={18} />
              LinkedIn
            </Button>
          </Reveal>
          <Reveal delay={0.3}>
            <Button
              as="a"
              href={`mailto:${profile.email}`}
              variant="secondary"
              size="lg"
              className="hover:bg-ion/10 hover:border-ion/40 hover:shadow-[0_10px_30px_-14px_rgba(220,207,184,0.32)]"
            >
              <Mail size={18} />
              Email
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 md:right-20 opacity-20 pointer-events-none">
        <CoffeeSteam />
      </div>
    </section>
  )
}

export default memo(Contact)