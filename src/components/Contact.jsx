import {
  BriefcaseBusiness,
  GitFork,
  Mail,
  Phone,
} from 'lucide-react'
import SectionHeading from './SectionHeading'

function Contact() {
  return (
    <section className="section-shell" id="contact">
      <SectionHeading
        eyebrow="06 / Contact"
        title="Let&apos;s build something useful."
        description="Use the details below to discuss opportunities or client-based web projects."
      />
      <div className="contact-grid">
        <article className="contact-main panel">
          <span className="eyebrow">Start a conversation</span>
          <h3>Have a role or project in mind?</h3>
          <p>
            I&apos;m open to discussing full stack development opportunities and
            client-based web projects.
          </p>
          <a className="button button-primary" href="mailto:ashwinikitturkar7@gmail.com">
            Contact Me <Mail />
          </a>
        </article>
        <div className="contact-details panel" id="contact-details">
          <div className="contact-row">
            <span className="contact-icon"><Mail /></span>
            <div>
              <span>Email</span>
              <a href="mailto:ashwinikitturkar7@gmail.com">ashwinikitturkar7@gmail.com</a>
            </div>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><GitFork /></span>
            <div><span>GitHub</span><strong>Placeholder — add profile URL</strong></div>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><BriefcaseBusiness /></span>
            <div>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/ashwini-kitturkar-62a080203"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/ashwini-kitturkar-62a080203
              </a>
            </div>
          </div>
          <div className="contact-row">
            <span className="contact-icon"><Phone /></span>
            <div>
              <span>Phone</span>
              <a href="tel:+919606285837">+91 96062 85837</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

