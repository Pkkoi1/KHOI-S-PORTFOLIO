import { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaGlobe } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-dark-950/95 backdrop-blur-sm border-b border-dark-700'
        : 'bg-transparent'
    }`}>
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#home"
            className="text-xl font-bold gradient-text hover:opacity-80 transition-opacity"
            onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
          >
            Portfolio
          </a>

          <ul className={`hidden lg:flex items-center gap-8 ${isOpen ? 'active' : ''}`}>
            <li><a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>{t('nav.home')}</a></li>
            <li><a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>{t('nav.about')}</a></li>
            <li><a href="#skills" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('skills') }}>{t('nav.skills')}</a></li>
            <li><a href="#projects" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>{t('nav.projects')}</a></li>
            <li><a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>{t('nav.contact')}</a></li>
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 text-slate-300 hover:text-white"
              aria-label="Switch language"
            >
              <FaGlobe className="text-lg" />
              <span className={language === 'vi' ? 'text-primary-400' : 'text-slate-500'}>VN</span>
              <span className="text-slate-600">/</span>
              <span className={language === 'en' ? 'text-primary-400' : 'text-slate-500'}>EN</span>
            </button>
          </div>

          <button
            className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-dark-700 animate-fade-in">
            <ul className="flex flex-col gap-4">
              <li><a href="#home" className="text-slate-300 hover:text-primary-400 transition-colors font-medium block py-2" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>{t('nav.home')}</a></li>
              <li><a href="#about" className="text-slate-300 hover:text-primary-400 transition-colors font-medium block py-2" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>{t('nav.about')}</a></li>
              <li><a href="#skills" className="text-slate-300 hover:text-primary-400 transition-colors font-medium block py-2" onClick={(e) => { e.preventDefault(); scrollToSection('skills') }}>{t('nav.skills')}</a></li>
              <li><a href="#projects" className="text-slate-300 hover:text-primary-400 transition-colors font-medium block py-2" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>{t('nav.projects')}</a></li>
              <li><a href="#contact" className="text-slate-300 hover:text-primary-400 transition-colors font-medium block py-2" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>{t('nav.contact')}</a></li>
            </ul>
            <div className="pt-4 flex justify-center">
              <button
                onClick={toggleLanguage}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <FaGlobe className="text-lg" />
                <span className={language === 'vi' ? 'text-primary-400' : 'text-slate-500'}>VN</span>
                <span className="text-slate-600">/</span>
                <span className={language === 'en' ? 'text-primary-400' : 'text-slate-500'}>EN</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
