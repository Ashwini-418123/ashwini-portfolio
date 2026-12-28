import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'

function Education() {
  return (
    <section className="section-shell" id="education">
      <SectionHeading eyebrow="05 / Education" title="Academic foundation." />
      <article className="education-card panel">
        <div className="education-icon"><GraduationCap /></div>
        <div>
          <span className="eyebrow">Bachelor of Engineering (B.E.)</span>
          <h3>Electronics and Communication Engineering</h3>
          <p>KLS Vishwanathrao Deshpande Institute of Technology</p>
        </div>
      </article>
    </section>
  )
}

export default Education

