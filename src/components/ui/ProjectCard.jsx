import { memo } from "react"
import { motion } from "framer-motion"

const statusColors = {
  Completed: "text-foreground/75 bg-foreground/[0.04] border-foreground/15",
  "In Development": "text-accent/90 bg-accent/[0.06] border-accent/25",
  "In Progress": "text-amber-400/80 bg-amber-400/5 border-amber-400/15",
  "Coming Soon": "text-muted bg-card border-border",
}

function ProjectCard({ project, index }) {
  const statusClass =
    statusColors[project.status] || statusColors["Coming Soon"]

  return (
    <motion.div
      className="group block relative"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mission-card relative overflow-hidden rounded-2xl border border-border/80 bg-card p-8 md:p-10 transition-all duration-500 hover:border-accent/20 hover:bg-card/60 hover:-translate-y-[4px] hover:shadow-[0_16px_52px_-18px_rgba(214,198,168,0.12),0_12px_44px_-20px_rgba(88,166,255,0.10)]">
        {/* Flagship energy hairline */}
        {project.featured && (
          <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
        )}

        {/* Flagship targeting brackets */}
        {project.featured && (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 hidden md:block w-3.5 h-3.5 border-l border-t border-accent/25" />
            <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 hidden md:block w-3.5 h-3.5 border-r border-t border-accent/25" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 hidden md:block w-3.5 h-3.5 border-b border-l border-accent/25" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 hidden md:block w-3.5 h-3.5 border-b border-r border-accent/25" />
          </>
        )}

        {/* Orbital trajectory motif */}
        <svg
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-56 h-56 pointer-events-none opacity-70 transition-opacity duration-700 group-hover:opacity-100"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="rgba(214, 198, 168, 0.10)"
            strokeWidth="0.35"
            strokeLinecap="round"
            strokeDasharray="210 92"
            transform="rotate(-30 50 50)"
          />
        </svg>
        <svg
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-56 h-56 pointer-events-none opacity-70 transition-opacity duration-700 group-hover:opacity-100 hidden md:block"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="36"
            stroke="rgba(88, 166, 255, 0.07)"
            strokeWidth="0.3"
            strokeLinecap="round"
            strokeDasharray="60 166"
            transform="rotate(140 50 50)"
          />
        </svg>

        <div className="flex flex-col gap-6">
          {project.featuredImage && (
            <img
              src={project.featuredImage}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full aspect-video object-cover rounded-xl border border-border/80"
            />
          )}
          <div className="flex items-center justify-between">
            {project.logo ? (
              <div className="relative">
                {project.featured && (
                  <span aria-hidden="true" className="absolute -inset-3 rounded-full border border-accent/15" />
                )}
                <div
                  aria-hidden="true"
                  className={`absolute rounded-full blur-xl bg-accent/10 group-hover:bg-accent/[0.16] transition-colors duration-700 ${
                    project.featured ? "-inset-6" : "-inset-4"
                  }`}
                />
                <img
                  src={project.logo}
                  alt={`${project.title} logo`}
                  loading="lazy"
                  className={`relative object-contain transition-transform duration-700 group-hover:scale-[1.04] ${
                    project.featured
                      ? "w-24 h-24 md:w-28 md:h-28"
                      : "w-16 h-16 md:w-20 md:h-20"
                  }`}
                />
              </div>
            ) : (
              <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/15 transition-all duration-300">
                <div className="w-4 h-4 rounded-full bg-accent/60 group-hover:bg-accent/80 transition-all duration-300" />
              </div>
            )}
            {project.status && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium tracking-wide rounded-full border ${statusClass}`}
              >
                <span
                  aria-hidden="true"
                  className="w-1 h-1 rounded-full bg-current transition-transform duration-500 group-hover:scale-125"
                />
                {project.status}
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-3.5 mb-2">
              <span
                className="font-body text-[10px] text-muted/60 tracking-[0.25em] uppercase select-none transition-colors duration-500 group-hover:text-muted/90"
                aria-hidden="true"
              >
                Mission {String(index + 1).padStart(2, "0")}
              </span>
              {project.featured && (
                <span
                  aria-hidden="true"
                  className="font-body text-[9px] text-accent/60 tracking-[0.22em] uppercase select-none"
                >
                  Primary
                </span>
              )}
            </div>
            <h3 className="font-heading text-2xl md:text-3xl text-foreground leading-snug tracking-tight">
              {project.title}
            </h3>
            <div aria-hidden="true" className="h-px w-12 mt-4 bg-gradient-to-r from-accent/40 to-transparent" />
          </div>
          <p className="font-body text-muted leading-relaxed max-w-prose">
            {project.description}
          </p>
          {project.tech && project.tech.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <span className="font-body text-[10px] uppercase tracking-[0.22em] text-muted/50">
                Technology
              </span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-medium text-muted/90 bg-foreground/[0.03] rounded-full border border-border/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ion/80 hover:text-ion transition-colors duration-300 mt-1"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default memo(ProjectCard)
