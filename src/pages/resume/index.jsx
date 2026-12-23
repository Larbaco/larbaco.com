import React, { useContext, useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faGlobe,
  faBriefcase,
  faGraduationCap,
  faCertificate,
  faCode,
  faLanguage
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import './styles.css';
import './print.css';
import PrintButton from '../../components/PrintButton';
import { LanguageContext } from '../../App';

export default function Resume() {
  const [resumeData, setResumeData] = useState(null);
  const [error, setError] = useState(null);
  const [collapsedSections, setCollapsedSections] = useState({
    summary: false,
    experience: false,
    education: false,
    skills: false,
    certifications: false,
    projects: false,
    languages: false
  });

  const { language } = useContext(LanguageContext);

  useEffect(() => {
    const loadResumeData = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}data/${language}.json`);
        if (!response.ok) throw new Error(language === 'pt' ? 'Falha ao carregar dados' : 'Failed to load data');
        const data = await response.json();
        setResumeData(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadResumeData();
  }, [language]);

  const toggleSection = (section) => {
    setCollapsedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const sectionTitles = {
    summary: language === 'pt' ? 'Resumo Profissional' : 'Professional Summary',
    experience: language === 'pt' ? 'Experiência Profissional' : 'Professional Experience',
    education: language === 'pt' ? 'Formação Acadêmica' : 'Education',
    skills: language === 'pt' ? 'Habilidades Técnicas' : 'Technical Skills',
    certifications: language === 'pt' ? 'Certificações' : 'Certifications',
    projects: language === 'pt' ? 'Projetos' : 'Projects',
    languages: language === 'pt' ? 'Idiomas' : 'Languages'
  };

  const sectionOrder = ['summary', 'experience', 'skills', 'education', 'certifications', 'projects', 'languages'];
  const getSectionNumber = (section) => String(sectionOrder.indexOf(section) + 1).padStart(2, '0');

  const resumeCopy = {
    label: language === 'pt' ? '05 / Currículo' : '05 / Resume',
    contact: language === 'pt' ? 'Contato direto' : 'Direct contact',
    overview: language === 'pt' ? 'Visão rápida' : 'Snapshot',
    experience: language === 'pt' ? 'Experiências' : 'Experience',
    skills: language === 'pt' ? 'Habilidades técnicas' : 'Technical skills',
    certifications: language === 'pt' ? 'Certificações' : 'Certifications',
    projects: language === 'pt' ? 'Projetos' : 'Projects',
    open: language === 'pt' ? 'Expandir' : 'Expand',
    collapse: language === 'pt' ? 'Recolher' : 'Collapse',
    error: language === 'pt' ? 'Erro' : 'Error',
    loading: language === 'pt' ? 'Carregando...' : 'Loading...',
    code: language === 'pt' ? 'Código' : 'Code'
  };

  // The visible label of the toggle comes from data-toggle, through styles.css
  const headerProps = (section) => ({
    onClick: () => toggleSection(section),
    className: `section-header ${collapsedSections[section] ? 'collapsed' : ''}`,
    'aria-expanded': !collapsedSections[section],
    'data-toggle': collapsedSections[section] ? resumeCopy.open : resumeCopy.collapse
  });

  const contactItems = [
    { icon: faMapMarkerAlt, text: resumeData?.baseInfo?.contact?.location },
    { icon: faPhone, text: resumeData?.baseInfo?.contact?.phone, url: resumeData?.baseInfo?.contact?.phone ? `tel:+${resumeData.baseInfo.contact.phone.replace(/\D/g, '')}` : null },
    { icon: faEnvelope, text: resumeData?.baseInfo?.contact?.email, url: `mailto:${resumeData?.baseInfo?.contact?.email}` },
    { icon: faGlobe, text: resumeData?.baseInfo?.contact?.website, url: resumeData?.baseInfo?.contact?.website },
    { icon: faLinkedin, text: resumeData?.baseInfo?.contact?.linkedin, url: resumeData?.baseInfo?.contact?.linkedin }
  ];

  if (error) return <div className="resume error">{resumeCopy.error}: {error}</div>;
  if (!resumeData) return <div className="resume loading">{resumeCopy.loading}</div>;

  return (
    <div className="resume">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <div className="profile-picture">
              <img
                src={`${import.meta.env.BASE_URL}images/profile-354.webp`}
                alt={resumeData.baseInfo.name}
                onError={(e) => e.target.src = `${import.meta.env.BASE_URL}images/logo192.png`}
              />
            </div>
            <div className="header-text">
              <p className="resume-label">{resumeCopy.label}</p>
              <h1>{resumeData.baseInfo.name}</h1>
              <p className="job-title">{resumeData.baseInfo.title}</p>
            </div>
          </div>
          <div className="header-right">
            <span className="contact-group">{resumeCopy.contact}</span>
            <div className="contact-info">
              {contactItems.map((item, index) => item.text && (
                <p key={index}>
                  <FontAwesomeIcon icon={item.icon} className="contact-icon" />
                  {item.url ? (
                    <a href={item.url} {...(item.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{item.text}</a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </p>
              ))}
            </div>
          </div>
        </header>

        <section className="resume-overview" aria-label={resumeCopy.overview}>
          <p>{resumeCopy.overview}</p>
          <div>
            <span>{resumeData.experience.length}</span>
            <strong>{resumeCopy.experience}</strong>
          </div>
          <div>
            <span>{resumeData.technical_skills?.length || 0}</span>
            <strong>{resumeCopy.skills}</strong>
          </div>
          <div>
            <span>{resumeData.certifications?.length || 0}</span>
            <strong>{resumeCopy.certifications}</strong>
          </div>
          <div>
            <span>{resumeData.projects?.length || 0}</span>
            <strong>{resumeCopy.projects}</strong>
          </div>
        </section>

        {/* 1. Summary */}
        <section className="section">
          <h2 className="section-heading-row">
            <button type="button" {...headerProps('summary')}>
              <span className="section-index">{getSectionNumber('summary')}</span>
              <span>{sectionTitles.summary}</span>
            </button>
          </h2>
          <div className={`content ${collapsedSections.summary ? 'collapsed' : ''}`} aria-hidden={collapsedSections.summary}>
            <div><p>{resumeData.professional_summary}</p></div>
          </div>
        </section>

        {/* 2. Experience */}
        <section className="section">
          <h2 className="section-heading-row">
            <button type="button" {...headerProps('experience')}>
              <span className="section-index">{getSectionNumber('experience')}</span>
              <span>{sectionTitles.experience}</span>
            </button>
          </h2>
          <div className={`content ${collapsedSections.experience ? 'collapsed' : ''}`} aria-hidden={collapsedSections.experience}>
            <div>
              <div className="experience-timeline">
                {resumeData.experience.map((exp, index) => (
                  <div key={index} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div className="item-date">{exp.dates}</div>
                      <h3 className="item-title"><FontAwesomeIcon icon={faBriefcase} /> {exp.title}</h3>
                      <p className="item-company">{exp.company}</p>
                      <div className="item-description">
                        {exp.description.map((desc, i) => <p key={i}>{desc}</p>)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Skills */}
        {resumeData.technical_skills && (
          <section className="section">
            <h2 className="section-heading-row">
              <button type="button" {...headerProps('skills')}>
                <span className="section-index">{getSectionNumber('skills')}</span>
                <span>{sectionTitles.skills}</span>
              </button>
            </h2>
            <div className={`content ${collapsedSections.skills ? 'collapsed' : ''}`} aria-hidden={collapsedSections.skills}>
              <div>
                <div className="skills-container">
                  {resumeData.technical_skills.map((skill, index) => (
                    <div key={index} className="skill-item">
                      <div className="skill-header">
                        <h3>{skill.name}</h3>
                        {skill.strength && (
                          <div className="skill-strength">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`strength-dot ${i < skill.strength ? 'filled' : ''}`} />
                            ))}
                          </div>
                        )}
                      </div>
                      {skill.description && <p className="skill-description">{skill.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Education */}
        <section className="section">
          <h2 className="section-heading-row">
            <button type="button" {...headerProps('education')}>
              <span className="section-index">{getSectionNumber('education')}</span>
              <span>{sectionTitles.education}</span>
            </button>
          </h2>
          <div className={`content ${collapsedSections.education ? 'collapsed' : ''}`} aria-hidden={collapsedSections.education}>
            <div>
              {resumeData.education.map((edu, index) => (
                <div key={index} className="education-item">
                  <h3 className="item-title"><FontAwesomeIcon icon={faGraduationCap} /> {edu.degree}</h3>
                  <p className="item-institution">{edu.institution}</p>
                  {edu.dates && <div className="item-date">{edu.dates}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Certifications */}
        {resumeData.certifications && (
          <section className="section">
            <h2 className="section-heading-row">
              <button type="button" {...headerProps('certifications')}>
                <span className="section-index">{getSectionNumber('certifications')}</span>
                <span>{sectionTitles.certifications}</span>
              </button>
            </h2>
            <div className={`content ${collapsedSections.certifications ? 'collapsed' : ''}`} aria-hidden={collapsedSections.certifications}>
              <div>
                <ul className="certifications-list">
                  {resumeData.certifications.map((cert, index) => (
                    <li key={index} className="certification-item">
                      <FontAwesomeIcon icon={faCertificate} className="cert-icon" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* 6. Projects */}
        {resumeData.projects && (
          <section className="section">
            <h2 className="section-heading-row">
              <button type="button" {...headerProps('projects')}>
                <span className="section-index">{getSectionNumber('projects')}</span>
                <span>{sectionTitles.projects}</span>
              </button>
            </h2>
            <div className={`content ${collapsedSections.projects ? 'collapsed' : ''}`} aria-hidden={collapsedSections.projects}>
              <div>
                {resumeData.projects.map((project, index) => (
                  <div key={index} className="project-item">
                    <h3 className="item-title"><FontAwesomeIcon icon={faCode} /> {project.name}</h3>
                    {project.description && <p className="item-description">{project.description}</p>}
                    {project.url && (
                      <p className="item-description">
                        {resumeCopy.code}: <a href={project.url} target="_blank" rel="noopener noreferrer">{project.url}</a>
                      </p>
                    )}
                    {project.technologies && (
                      <div className="project-technologies">
                        <strong>{language === 'pt' ? 'Tecnologias:' : 'Technologies:'}</strong> {project.technologies}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. Languages */}
        {resumeData.languages && (
          <section className="section">
            <h2 className="section-heading-row">
              <button type="button" {...headerProps('languages')}>
                <span className="section-index">{getSectionNumber('languages')}</span>
                <span>{sectionTitles.languages}</span>
              </button>
            </h2>
            <div className={`content ${collapsedSections.languages ? 'collapsed' : ''}`} aria-hidden={collapsedSections.languages}>
              <div>
                <ul className="languages-list">
                  {resumeData.languages.map((lang, index) => (
                    <li key={index} className="language-item">
                      <FontAwesomeIcon icon={faLanguage} className="lang-icon" />
                      <span>{lang}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </div>
      <div className="resume-print-control">
        <PrintButton />
      </div>
    </div>
  );
}
