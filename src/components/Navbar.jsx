import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/portfolioData'

function Navbar({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const headerRef = useRef(null)

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    const updateActiveSection = () => {
      const headerOffset = 140
      const current = sections.reduce((active, section) => (
        section.getBoundingClientRect().top <= headerOffset ? section : active
      ), sections[0])
      if (current) setActiveSection(current.id)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [])

  return (
    <header className="site-header" ref={headerRef}>
      <a className="brand" href="#home" aria-label="Ashwini Kitturkar home">
        <span>AK</span>
        <strong>Ashwini Kitturkar</strong>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href.slice(1) ? 'is-active' : ''}
            aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
            onClick={() => {
              setActiveSection(item.href.slice(1))
              setMenuOpen(false)
            }}
          >
            {item.label}
          </a>
        ))}
        <button
          className="nav-resume"
          type="button"
          onClick={() => {
            setMenuOpen(false)
            onOpenResume()
          }}
        >
          Resume
        </button>
      </nav>
    </header>
  )
}

export default Navbar

