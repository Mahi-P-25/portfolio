import { memo } from "react"
import { projects } from "../../data/projects"
import SectionHeading from "../ui/SectionHeading"
import ProjectCard from "../ui/ProjectCard"
import Reveal from "../ui/Reveal"

function Projects() {
  return (
    <section id="projects" className="py-section-mobile md:py-section">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p aria-hidden="true" className="font-body text-[9px] tracking-[0.3em] uppercase text-muted/50 mb-3 select-none">
            Mission Control
          </p>
          <SectionHeading number={4} title="Projects" />
        </Reveal>

        {projects.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-12 md:p-16 text-center">
              <span className="font-heading text-2xl md:text-3xl text-muted block mb-3">
                Coming Soon
              </span>
              <p className="font-body text-base text-muted max-w-md mx-auto leading-relaxed">
                I'm currently working on projects that I'm excited to share.
                Check back soon.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, i) => (
              <div key={project.title} className={project.featured ? "md:col-span-2" : ""}>
                <ProjectCard project={project} index={i} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default memo(Projects)