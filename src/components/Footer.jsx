import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer section-shell">
      <div>
        <a className="brand" href="#home"><span>AK</span><strong>Ashwini Kitturkar</strong></a>
        <p>Full Stack Developer · Building reliable web experiences.</p>
      </div>
      <div className="footer-links">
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
      <span>© {new Date().getFullYear()} Ashwini Kitturkar</span>
    </footer>
  )
}

export default Footer

