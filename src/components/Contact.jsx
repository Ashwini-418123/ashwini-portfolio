import { Mail, Phone } from 'lucide-react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import SectionHeading from './SectionHeading'

function Contact() {
  const email = 'ashwinikitturkar7@gmail.com'
  const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`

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
          <a
            className="button button-primary"
            href={composeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Contact Me <Mail />
          </a>
        </article>
        <div className="contact-details panel" id="contact-details">
          <div className="contact-row">
            <a
              className="contact-icon"
              href={composeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Email Ashwini"
            >
              <FaEnvelope />
            </a>
            <div>
              <span>Email</span>
              <a
                href={composeUrl}
                target="_blank"
                rel="noreferrer"
              >
                {email}
              </a>
            </div>
          </div>
          <div className="contact-row">
            <a
              className="contact-icon"
              href="https://github.com/Ashwini-418123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub />
            </a>
            <div>
              <span>GitHub</span>
              <a
                href="https://github.com/Ashwini-418123"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Ashwini-418123
              </a>
            </div>
          </div>
          <div className="contact-row">
            <a
              className="contact-icon"
              href="https://www.linkedin.com/in/ashwini-kitturkar-62a080203"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin />
            </a>
            <div>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/ashwini-kitturkar-62a080203"
                target="_blank"
                rel="noopener noreferrer"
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

