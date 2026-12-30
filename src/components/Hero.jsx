import { Activity, ArrowDownRight, MapPin, Mail, Zap } from 'lucide-react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

function Hero({ onOpenResume }) {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy panel">
        <div className="availability">
          <span className="status-dot" />
          Available for opportunities
        </div>
        <p className="hero-kicker">Full Stack Developer</p>
        <h1>Hi, I&apos;m Ashwini Kitturkar.</h1>
        <p className="hero-intro">
          I build reliable web and mobile applications end-to-end—from responsive,
          user-friendly interfaces to scalable backend APIs. Currently working as a
          Junior Software Engineer at Indpro AB.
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
          <a
            href="https://github.com/Ashwini-418123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/ashwini-kitturkar-62a080203"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ashwinikitturkar7@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email Ashwini"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      <div className="hero-stack">
        <div className="hero-mini panel">
          <span className="eyebrow">Currently</span>
          <strong>Junior Software Engineer</strong>
          <p>Full stack development at Indpro AB.</p>
        </div>
        <div className="hero-dashboard-wrap">
          <div className="system-status-card" aria-label="Developer system status overview">
            <div className="status-card-header">
              <span className="status-gauge"><Activity /></span>
              <div>
                <h3>SYSTEM STATUS / OVERVIEW</h3>
                <p>Quick Developer Pulse</p>
              </div>
            </div>
            <div className="status-rows">
              <div className="status-row">
                <span>Status</span>
                <strong><i className="status-live" />Open to Full-Stack Roles</strong>
              </div>
              <div className="status-row">
                <span>Location</span>
                <strong><MapPin />Bengaluru, India</strong>
              </div>
              <div className="status-row">
                <span>Core Focus</span>
                <strong><Zap />Web, Mobile &amp; Backend APIs</strong>
              </div>
            </div>
            <div className="activity-chart">
              <div className="activity-label">
                <span>Activity / Commit Velocity</span>
                <strong>~2 yrs</strong>
                <small>experience</small>
              </div>
              <svg viewBox="0 0 180 46" aria-hidden="true">
                <path d="M2 38 L28 31 L50 34 L72 18 L96 24 L118 12 L142 18 L178 5" />
                <g>
                  <rect x="2" y="34" width="8" height="10" /><rect x="16" y="27" width="8" height="17" />
                  <rect x="30" y="31" width="8" height="13" /><rect x="44" y="20" width="8" height="24" />
                  <rect x="58" y="24" width="8" height="20" /><rect x="72" y="14" width="8" height="30" />
                  <rect x="86" y="19" width="8" height="25" /><rect x="100" y="10" width="8" height="34" />
                  <rect x="114" y="16" width="8" height="28" /><rect x="128" y="8" width="8" height="36" />
                  <rect x="142" y="13" width="8" height="31" /><rect x="156" y="4" width="8" height="40" />
                  <rect x="170" y="9" width="8" height="35" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

