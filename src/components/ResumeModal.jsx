import { useEffect } from 'react'
import { Download, X } from 'lucide-react'

function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="modal-card resume-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close resume preview">
          <X />
        </button>
        <span className="eyebrow">Resume preview</span>
        <h2 id="resume-modal-title">Ashwini Kitturkar</h2>
        <p className="modal-lead">Full Stack Developer · Approximately 2 years of experience</p>
        <div className="resume-preview">
          <div>
            <h3>Experience</h3>
            <strong>Junior Software Engineer · Indpro AB</strong>
            <p>Full Stack Developer · Client-based web application development</p>
          </div>
          <div>
            <h3>Core skills</h3>
            <p>Java, JavaScript, TypeScript, React, Angular, REST APIs, PostgreSQL, Git, Postman, Playwright</p>
          </div>
          <div>
            <h3>Education</h3>
            <p>B.E. in Electronics and Communication Engineering</p>
          </div>
        </div>
        <div className="resume-note">
          <Download />
          <span>
            A downloadable resume file has not been provided yet. Replace this preview with your final PDF
            when available.
          </span>
        </div>
      </div>
    </div>
  )
}

export default ResumeModal

