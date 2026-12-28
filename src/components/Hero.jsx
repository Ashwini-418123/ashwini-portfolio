import { ArrowDownRight, Contact, GitFork, Mail } from 'lucide-react'

function Hero({ onOpenResume }) {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy panel">
        <div className="availability">
          <span className="status-dot" />
          Available for opportunities
        </div>
        <p className="hero-kicker">Hello, I&apos;m Ashwini 👋</p>
        <h1>
          Full Stack <span>Developer</span>
        </h1>
        <p className="hero-intro">
          I enjoy transforming ideas and business requirements into practical,
          reliable software solutions. With experience across web application development,
          mobile application development and backend systems, I work on bringing different
          layers of an application together. From developing intuitive user interfaces
          and integrating REST APIs to handling application data, troubleshooting issues
          and improving functionality, I focus on building maintainable applications that
          deliver meaningful results.
        </p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={onOpenResume}>
            View Resume <ArrowDownRight size={18} />
          </button>
          <a className="button button-secondary" href="#contact">
            Contact Me <Mail size={18} />
          </a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href="#contact" aria-label="GitHub profile placeholder"><GitFork /></a>
          <a
            href="https://www.linkedin.com/in/ashwini-kitturkar-62a080203"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <Contact />
          </a>
        </div>
      </div>

      <div className="hero-stack">
        <div className="hero-visual panel">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-mark">&lt;/&gt;</div>
          <div className="visual-label">Build. Test. Improve.</div>
        </div>
        <div className="hero-mini panel">
          <span className="eyebrow">Currently</span>
          <strong>Junior Software Engineer</strong>
          <p>Full stack development at Indpro AB.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero

