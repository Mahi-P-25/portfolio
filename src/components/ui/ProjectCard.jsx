import { memo } from "react"
import { motion } from "framer-motion"

const statusColors = {
  Completed: "text-green-400/80 bg-green-400/5 border-green-400/15",
  "In Progress": "text-amber-400/80 bg-amber-400/5 border-amber-400/15",
  "Coming Soon": "text-muted bg-card border-border",
}

function ProjectCard({ project, index }) {
  const statusClass =
    statusColors[project.status] || statusColors["Coming Soon"]

  return (
    <motion.div
      className="group block relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-8 md:p-10 transition-all duration-500 hover:border-accent/20 hover:bg-card/60 hover:-translate-y-[4px] hover:shadow-[0_12px_48px_-16px_rgba(214,198,168,0.1)]">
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
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                loading="lazy"
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/15 transition-all duration-300">
                <div className="w-4 h-4 rounded-full bg-accent/60 group-hover:bg-accent/80 transition-all duration-300" />
              </div>
            )}
            {project.status && (
              <span
                className={`px-3 py-1 text-xs font-medium rounded-full border ${statusClass}`}
              >
                {project.status}
              </span>
            )}
          </div>
          <h3 className="font-heading text-2xl md:text-3xl text-foreground leading-snug tracking-tight">
            {project.title}
          </h3>
          <p className="font-body text-muted leading-relaxed max-w-prose">
            {project.description}
          </p>
          {project.tech && project.tech.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium text-muted bg-accent/10 rounded-full border border-accent/5"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent/80 hover:text-accent transition-all duration-300 mt-1"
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