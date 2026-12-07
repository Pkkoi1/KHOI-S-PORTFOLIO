import { FaGithub, FaEnvelope } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/Pkkoi1', label: 'GitHub' },
    { icon: <FaEnvelope />, href: 'mailto:kkoi.pm134@gmail.com', label: 'Email' }
  ]

  return (
    <footer className="border-t border-dark-700 bg-dark-950/80 py-7">
      <div className="container flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <a href="#home" className="gradient-text text-lg font-bold">Phạm Đăng Khôi</a>
            <p className="mt-1 text-sm text-slate-500">&copy; {currentYear} {t('footer.rights')}</p>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-dark-700 text-slate-400 transition-colors hover:border-primary-500 hover:text-primary-400"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
      </div>
    </footer>
  )
}

export default Footer
