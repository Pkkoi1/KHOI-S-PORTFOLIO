import type { ReactNode } from 'react'
import {
  FaBrain,
  FaBriefcase,
  FaCode,
  FaComments,
  FaDatabase,
  FaJava,
  FaPalette,
  FaRobot,
} from 'react-icons/fa'
import {
  SiAntdesign,
  SiAnthropic,
  SiCss,
  SiDocker,
  SiFigma,
  SiGit,
  SiGoogle,
  SiHtml5,
  SiJavascript,
  SiMariadb,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import useInView from '../hooks/useInView'
import { useLanguage } from '../context/LanguageContext'

type Skill = { name: string; icon: ReactNode; color: string }
type SkillItemProps = { skill: Skill; delay?: number }
const SkillItem = ({ skill, delay = 0 }: SkillItemProps) => {
  const [ref, inView] = useInView({ threshold: 0.12 })
  return (
    <div
      ref={ref}
      className={`skill-chip flex flex-col items-center justify-center gap-2 rounded-xl border border-dark-700 bg-dark-900/70 p-3 text-center transition-all duration-300 hover:border-primary-500/50 hover:bg-dark-900 ${inView ? 'animate-fade-in-up opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="skill-icon flex justify-center text-5xl" style={{ color: skill.color }} aria-hidden="true">
        {skill.icon}
      </div>
      <h4 className="text-xs font-medium leading-tight text-slate-200">{skill.name}</h4>
    </div>
  )
}

const skillGroups = [
  {
    titleKey: 'skills.programmingLanguages',
    skills: [
      { name: 'HTML', icon: <SiHtml5 />, color: '#E34F26' },
      { name: 'CSS', icon: <SiCss />, color: '#1572B6' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
    ],
  },
  {
    titleKey: 'skills.frameworks',
    skills: [
      { name: 'ReactJS', icon: <SiReact />, color: '#61DAFB' },
      { name: 'React Native', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { name: 'Ant Design', icon: <SiAntdesign />, color: '#0170FE' },
    ],
  },
  {
    titleKey: 'skills.backend',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#5FA04E' },
    ],
  },
  {
    titleKey: 'skills.databases',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'SQL Server', icon: <FaDatabase />, color: '#CC2927' },
      { name: 'MariaDB', icon: <SiMariadb />, color: '#003545' },
    ],
  },
  {
    titleKey: 'skills.tools',
    skills: [
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'Postman', icon: <SiPostman />, color: '#FF6C37' },
      { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
      { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
      { name: 'Canva', icon: <FaPalette />, color: '#00C4CC' },
      { name: 'MS Office', icon: <FaBriefcase />, color: '#D83B01' },
    ],
  },
  {
    titleKey: 'skills.ai',
    skills: [
      { name: 'Gemini API integration', icon: <SiGoogle />, color: '#4285F4' },
      { name: 'AI chat agents', icon: <FaRobot />, color: '#A855F7' },
      { name: 'AI-assisted development', icon: <FaCode />, color: '#22C55E' },
      { name: 'ChatGPT', icon: <FaComments />, color: '#10A37F' },
      { name: 'Claude', icon: <SiAnthropic />, color: '#D97757' },
      { name: 'Grok', icon: <FaBrain />, color: '#FFFFFF' },
    ],
  },
]

const Skills = () => {
  const { t } = useLanguage()

  return (
    <section id="skills" className="py-20 lg:py-28 bg-gradient-main">
      <div className="container">
        <h2 className="section-title">{t('skills.title')}</h2>
        <div className="space-y-8">
          {skillGroups.map((group) => (
            <div key={group.titleKey}>
              <h3 className="mb-3 text-lg font-semibold text-slate-200">{t(group.titleKey)}</h3>
              <div className="skills-grid">
                {group.skills.map((skill, index) => (
                  <SkillItem key={skill.name} skill={skill} delay={index * 0.06} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
