import { ArrowRight } from 'lucide-react'
import { projects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

function Projects({ onOpenProject }) {
  return (
    <section className="section-shell" id="projects">
      <SectionHeading
        eyebrow="04 / PROJECTS"
        title="Selected client work across web and mobile."
        description="Production platforms built for Nordic retail, hospitality, and workplace operations—summarized with confidentiality in mind."
      />
      <p className="nda-note">Client work under NDA — no public GitHub repositories or live demos are linked.</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card panel" key={project.id}>
            <h3>{project.title}</h3>
            <span className="project-subtitle">{project.subtitle}</span>
            <div className="tags">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <button className="text-button" type="button" onClick={() => onOpenProject(project)}>
              View details <ArrowRight />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects

