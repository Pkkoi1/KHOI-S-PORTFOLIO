import {
  useState,
  type CSSProperties,
  type PointerEvent,
  type SyntheticEvent,
} from "react";
import { FaGithub, FaImage } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

type Project = {
  title: string;
  descriptionKey: string;
  roleKey?: string;
  image: string;
  tags: string[];
  codeLink: string;
};
type ProjectCardProps = {
  project: Project;
  index: number;
  t: (key: string) => string;
};
type ProjectStyle = CSSProperties & {
  "--spotlight-x": string;
  "--spotlight-y": string;
  "--tilt-x": string;
  "--tilt-y": string;
};

const ProjectCard = ({ project, index, t }: ProjectCardProps) => {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    setSpotlight({ x: x * 100, y: y * 100 });
    setTilt({ x: (0.5 - y) * 8, y: (x - 0.5) * 8 });
  };

  return (
    <article
      className="project-card card card-glow overflow-hidden animate-fade-in-up"
      style={
        {
          animationDelay: `${index * 0.1}s`,
          "--spotlight-x": `${spotlight.x}%`,
          "--spotlight-y": `${spotlight.y}%`,
          "--tilt-x": `${tilt.x}deg`,
          "--tilt-y": `${tilt.y}deg`,
        } as ProjectStyle
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="project-image relative aspect-[16/9] overflow-hidden border-b border-dark-700 bg-gradient-to-br from-primary-500/15 via-dark-900 to-pink-500/15">
        <div
          className={`project-image-placeholder absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center ${imageFailed ? "text-rose-300" : "text-slate-400"} ${imageLoaded ? "opacity-0" : "opacity-100"}`}
        >
          <FaImage className="text-3xl" aria-hidden="true" />
          <span className="text-sm">
            {t(imageFailed ? "projects.imageError" : "projects.imageLoading")}
          </span>
        </div>
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
          onError={(event: SyntheticEvent<HTMLImageElement>) => {
            setImageFailed(true);
            event.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div className="p-6 bg-gradient-to-br from-primary-500/10 to-pink-500/10">
        <h3 className="text-xl font-semibold text-white mb-2">
          {project.title}
        </h3>
        <p className="text-slate-400">{t(project.descriptionKey)}</p>
        {project.roleKey && (
          <p className="mt-3 text-sm text-slate-300">
            <span className="font-semibold text-primary-300">
              {t("projects.role")}:{" "}
            </span>
            {t(project.roleKey)}
          </p>
        )}
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="project-tag px-3 py-1 text-sm font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href={project.codeLink}
          className="btn btn-secondary text-sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="text-sm" /> {t("projects.code")}
        </a>
      </div>
    </article>
  );
};

const projects = [
  {
    title: "StudyShare",
    descriptionKey: "projects.studyShareDescription",
    roleKey: "projects.studyShareRole",
    image: "/images/projects/edy.png",
    tags: [
      "ReactJS",
      "Node.js",
      "Tailwind CSS",
      "MongoDB",
      "Cloudinary",
      "Docker",
      "Ant Design",
      "Render",
    ],
    codeLink: "https://github.com/Pkkoi1/Edy_FE",
  },
  {
    title: "AppChat Sophy",
    descriptionKey: "projects.appChatDescription",
    roleKey: "projects.appChatRole",
    image: "/images/projects/sophy.png",
    tags: [
      "React Native",
      "Node.js",
      "MongoDB",
      "Firebase",
      "ZegoCloud",
      "Cloudinary",
      "Gemini AI",
    ],
    codeLink: "https://github.com/Pkkoi1/AppChat_Sophy",
  },
  {
    title: "Green Veggies",
    descriptionKey: "projects.greenVeggiesDescription",
    roleKey: "projects.greenVeggiesRole",
    image: "/images/projects/greenveggies.png",
    tags: ["Grocery", "E-commerce", "Admin Dashboard"],
    codeLink: "https://github.com/Pkkoi1/GreenVeggies_FE",
  },
  {
    title: "N11 Smile Shop",
    descriptionKey: "projects.smileShopDescription",
    image: "/images/projects/n11-smile-shop.jpg",
    tags: ["Online Shop", "Frontend"],
    codeLink: "https://github.com/Pkkoi1/N11_SmileShope",
  },
];

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-20 lg:py-28 bg-gradient-main">
      <div className="container">
        <h2 className="section-title">{t("projects.title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
