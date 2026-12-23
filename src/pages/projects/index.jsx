import React, { useContext } from "react";
import { LanguageContext } from "../../App";
import enData from "./en.json";
import ptData from "./pt.json";
import "./styles.css";

const PAGE_COPY = {
  pt: {
    label: "02 / Projetos",
    title: "Projetos selecionados",
    intro: "Projetos pessoais e acadêmicos: um port nativo com compilação e publicação automáticas, ferramentas web e estudos em Python e C.",
    featured: "Destaque",
    secondary: "Outros projetos",
    demo: "Demo",
    code: "Código"
  },
  en: {
    label: "02 / Projects",
    title: "Selected projects",
    intro: "Personal and academic projects: a native port with automated builds and releases, web tools and studies in Python and C.",
    featured: "Featured",
    secondary: "Other projects",
    demo: "Demo",
    code: "Code"
  }
};

const hasUrl = (url) => Boolean(url) && url.trim() !== "#";

const ProjectActions = ({ project, copy }) => (
  <div className="project-actions">
    {hasUrl(project.demoUrl) && (
      <a href={project.demoUrl} className="project-action primary" target="_blank" rel="noopener noreferrer" aria-label={`${copy.demo}: ${project.title}`}>
        {copy.demo}
      </a>
    )}
    {hasUrl(project.codeUrl) && (
      <a href={project.codeUrl} className="project-action secondary" target="_blank" rel="noopener noreferrer" aria-label={`${copy.code}: ${project.title}`}>
        {copy.code}
      </a>
    )}
  </div>
);

export default function Projects() {
  const { language } = useContext(LanguageContext);
  const { projects } = language === "en" ? enData : ptData;
  const pageCopy = PAGE_COPY[language];
  const [featuredProject, ...secondaryProjects] = projects;
  const { delivery } = featuredProject;

  return (
    <div className="page-container projects-page">
      <section className="projects-header">
        <p>{pageCopy.label}</p>
        <h1>{pageCopy.title}</h1>
        <span>{pageCopy.intro}</span>
      </section>

      <section className="project-featured" aria-label={pageCopy.featured}>
        <div className="project-featured-copy">
          <span>{pageCopy.featured} · {featuredProject.kind}</span>
          <h2>{featuredProject.title}</h2>
          <p>{featuredProject.description}</p>
          <ProjectActions project={featuredProject} copy={pageCopy} />
        </div>
        {delivery && (
          <div className="project-featured-panel">
            <strong>{delivery.title}</strong>
            <ol>
              {delivery.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <small>{delivery.stack}</small>
          </div>
        )}
      </section>

      <section className="projects-secondary" aria-label={pageCopy.secondary}>
        <div className="section-heading">
          <p>{pageCopy.secondary}</p>
        </div>
        <div className="projects-grid">
          {secondaryProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-body">
                <span>{project.kind}</span>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <ProjectActions project={project} copy={pageCopy} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
