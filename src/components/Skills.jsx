import { Braces, Code2, Database, Wrench } from 'lucide-react'
import { skillGroups } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const icons = [Braces, Code2, Database, Wrench]

function Skills() {
  return (
    <section className="section-shell" id="skills">
      <SectionHeading
        eyebrow="03 / Skills"
        title="A versatile toolkit for modern web delivery."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index]
          return (
            <article className="skill-card panel" key={group.title}>
              <div className="skill-card-head">
                <Icon />
                <h3>{group.title}</h3>
              </div>
              <p className="skill-card-subtitle">{group.subtitle}</p>
              <div className="tags">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Skills

