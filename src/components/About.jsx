import { FaEnvelope, FaGithub } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

const About = () => {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-main">
      <div className="container">
        <h2 className="section-title">{t('about.title')}</h2>
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert lg:prose-lg max-w-none animate-fade-in-up">
            <p className="text-lg text-slate-300 mb-6">
              {t('about.description1')}
            </p>
            {t('about.description2') && (
              <p className="text-lg text-slate-300 mb-8">
                {t('about.description2')}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <a
              href="mailto:your-email@example.com"
              className="card card-glow group flex items-center gap-4 p-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <FaEnvelope className="text-xl text-white" />
              </div>
              <div>
                <span className="text-sm text-slate-400 block mb-1">{t('about.emailLabel')}</span>
                <span className="text-lg font-medium text-white">your-email@example.com</span>
              </div>
            </a>

            <a
              href="https://github.com/yourusername"
              className="card card-glow group flex items-center gap-4 p-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <FaGithub className="text-xl text-white" />
              </div>
              <div>
                <span className="text-sm text-slate-400 block mb-1">{t('about.githubLabel')}</span>
                <span className="text-lg font-medium text-white">github.com/yourusername</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
