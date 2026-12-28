import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

const responsibilities = [
  'Built and maintained responsive web and mobile interfaces across client portals',
  'Integrated REST APIs and handled relational data workflows',
  'Diagnosed and resolved UI, state, and functional defects across releases',
  'Authored and maintained Playwright end-to-end test cases',
  'Collaborated on code reviews, localization, and production support',
]

function Experience() {
  return (
    <section className="section-shell" id="experience">
      <SectionHeading
        eyebrow="02 / EXPERIENCE"
        title="Building across the complete application stack."
      />
      <article className="experience-card panel">
        <div className="experience-top">
          <div className="company-icon"><BriefcaseBusiness /></div>
          <div>
            <span className="eyebrow">INDPRO AB</span>
            <h3>Junior Software Engineer</h3>
            <p>Full Stack Developer · Client-based web & mobile applications</p>
          </div>
          <span className="experience-duration">Sep 2025 – December 2026</span>
        </div>
        <div className="experience-body">
          <p>
            Contributing to client-facing web and mobile products across UI implementation,
            API integration, maintenance, and automated testing.
          </p>
          <ul>
            {responsibilities.map((item) => (
              <li key={item}><CheckCircle2 /> {item}</li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}

export default Experience

