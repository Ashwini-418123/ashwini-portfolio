import { Code2, Layers3, TestTube2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section className="section-shell" id="about">
      <SectionHeading
        eyebrow="About"
        title="Building complete applications, one layer at a time."
      />
      <div className="about-grid">
        <article className="about-main panel">
          <p>
            I believe great software comes from connecting thoughtful design with reliable
            engineering. As a Full Stack Developer with approximately two years of
            professional experience, I&apos;ve contributed to client-based projects involving
            web applications, mobile development and backend functionality.
          </p>
          <p>
            My experience spans Java, JavaScript, TypeScript, React, Angular, REST API
            integration, PostgreSQL and SQL, along with automated testing using Playwright.
          </p>
          <p>
            From developing intuitive user interfaces and implementing application features
            to integrating backend services, managing data and troubleshooting technical
            issues, I enjoy working across different layers of software development.
          </p>
          <p>
            I focus on writing clean, maintainable code, understanding problems before
            solving them and building reliable applications that deliver practical value.
          </p>
        </article>
        <div className="about-facts">
          <article className="fact-card panel">
            <Code2 />
            <strong>Full Stack Development</strong>
            <p>Building responsive web and mobile interfaces backed by clean, maintainable application logic.</p>
            <span>React • Angular • TypeScript • Java</span>
          </article>
          <article className="fact-card panel">
            <Layers3 />
            <strong>APIs & Data Workflows</strong>
            <p>Connecting frontends to backend services, managing relational data, and keeping complex workflows in sync.</p>
            <span>REST APIs • PostgreSQL • SQL</span>
          </article>
          <article className="fact-card panel">
            <TestTube2 />
            <strong>Testing & Reliability</strong>
            <p>Catching bugs early, maintaining production features, and verifying critical user flows before release.</p>
            <span>Playwright E2E • Debugging • Maintenance</span>
          </article>
        </div>
      </div>
    </section>
  )
}

export default About

