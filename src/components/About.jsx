import { Code2, Layers3, TestTube2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section className="section-shell" id="about">
      <SectionHeading
        eyebrow="About Me"
        title="Connecting thoughtful design with reliable engineering."
      />
      <div className="about-grid">
        <article className="about-main panel">
          <p>
            With nearly 2 years of experience working with React.js, TypeScript,
            JavaScript, SQL, and a solid foundation in Java, I focus on turning complex
            product requirements into clean, maintainable software. I enjoy owning features
            across the full stack—from crafting responsive web and mobile interfaces to
            designing structured APIs, managing relational data flows, and ensuring solid
            end-to-end test coverage.
          </p>
          <p>
            At Indpro AB, I&apos;ve contributed to production web and mobile platforms ranging
            from multi-tenant SaaS applications to enterprise portals and claims-management
            systems. That hands-on experience has taught me how to work effectively with
            third-party integrations, role-based access control, and real-world edge cases
            where reliability matters most.
          </p>
          <p>
            Whether I&apos;m shipping a new workflow from scratch, optimizing an existing feature,
            or tracking down a tricky production bug, I prioritize readable code, practical
            tradeoffs, and clear collaboration with product, design, and engineering teams.
          </p>
        </article>
        <div className="about-facts">
          <article className="fact-card panel">
            <Code2 />
            <strong>Full Stack Development</strong>
            <p>Building responsive web and mobile interfaces with HTML, CSS, React.js, Next.js, Angular, TypeScript, and React Native / Ionic, backed by Node.js and NestJS.</p>
          </article>
          <article className="fact-card panel">
            <Layers3 />
            <strong>APIs & Data Workflows</strong>
            <p>Designing REST APIs, modeling data in PostgreSQL and SQL, handling third-party integrations, and implementing role-based access control.</p>
          </article>
          <article className="fact-card panel">
            <TestTube2 />
            <strong>Testing & Reliability</strong>
            <p>Writing end-to-end tests with Playwright, debugging systematically, and keeping codebases clean and easy to maintain over time.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About

