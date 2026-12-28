import { Contact, GitFork } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer section-shell">
      <div>
        <a className="brand" href="#home"><span>AK</span><strong>Ashwini Kitturkar</strong></a>
        <p>Full Stack Developer · Building reliable web experiences.</p>
      </div>
      <div className="footer-links">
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
      <span>© {new Date().getFullYear()} Ashwini Kitturkar</span>
    </footer>
  )
}

export default Footer

