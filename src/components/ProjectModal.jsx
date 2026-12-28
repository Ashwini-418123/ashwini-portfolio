import { useEffect } from 'react'
import { CheckCircle2, X } from 'lucide-react'

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details">
          <X />
        </button>
        <h2 id="project-modal-title">{project.title}</h2>
        <span className="eyebrow modal-project-subtitle">{project.subtitle}</span>
        <div className="modal-section">
          <h3>Architecture & Flows</h3>
          <ul>
            {project.architecture.map((point) => (
              <li key={point}><CheckCircle2 /> {point}</li>
            ))}
          </ul>
        </div>
        <div className="modal-section">
          <h3>My Ownership</h3>
          <ul>
            {project.ownership.map((point) => (
              <li key={point}><CheckCircle2 /> {point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProjectModal

