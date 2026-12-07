import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 400)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-primary-300/40 bg-gradient-to-br from-primary-500 to-pink-500 text-white shadow-lg shadow-primary-950/40 transition hover:-translate-y-1 hover:shadow-primary-500/30 sm:bottom-7 sm:right-7"
      aria-label={t('common.backToTop')}
      title={t('common.backToTop')}
    >
      <FaArrowUp aria-hidden="true" />
    </button>
  )
}

export default ScrollToTop
