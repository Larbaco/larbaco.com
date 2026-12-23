import React, { useState, useEffect, useRef, useCallback, createContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Footer from "./components/layout/Footer";
import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/projects";
import Contact from "./pages/contact";
import Resume from "./pages/resume";
import HiddenResume from "./pages/hidden-resume";
import NotFound from "./pages/not-found";
import NavLink from "./components/NavLink";
import PageMeta from "./components/PageMeta";
import RouteReset from "./components/RouteReset";
import { readLanguage, saveLanguage } from "./config/language";
import logo from './assets/images/logo.png';
import "./global.css";
import usFlag from "./assets/images/us.png";
import brFlag from "./assets/images/br.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

export const LanguageContext = createContext();

export const APP_CONFIG = {
  meta: {
    siteName: "Thiago Cabral"
  },
  translations: {
    en: {
      meta: {
        titles: {
          "/": "Thiago Cabral | DevOps and Platform Engineer",
          "/projects": "Projects | Thiago Cabral",
          "/about": "About | Thiago Cabral",
          "/contact": "Contact | Thiago Cabral",
          "/resume": "Resume | Thiago Cabral",
          "/hidden-resume": "Resume - Thiago Oliveira Cabral"
        },
        notFoundTitle: "Page not found | Thiago Cabral",
        description: "DevOps and platform engineer with about 3 years in DevOps and 8 in IT: Kubernetes, Terraform, AWS, Huawei Cloud, GitOps and CI/CD."
      },
      menu: {
        home: "HOME",
        projects: "PROJECTS",
        about: "ABOUT",
        contact: "CONTACT",
        resume: "RESUME"
      },
      footer: {
        madeBy: "Made by"
      },
      ui: {
        openMenu: "Open menu",
        closeMenu: "Close menu",
        printFormat: "View print version",
        skipToContent: "Skip to content"
      },
      content: {
        notFound: {
          title: "Page not found",
          text: "This address does not exist or has changed.",
          link: "Go to the home page"
        },
        home: {
          quote: "Life is fluid and fleeting, we must do our best in everything we do.",
          name: "Thiago Cabral",
          role: "DevOps and Platform Engineer",
          summary: "About 3 years in DevOps and 8 in IT. I built a Kubernetes platform on Huawei Cloud (development and staging) with Terraform and Argo CD, operated production workloads on AWS EKS and built CI/CD pipelines for federal agencies.",
          ctas: [
            { label: "Resume", href: "/resume", variant: "primary" },
            { label: "Projects", href: "/projects", variant: "secondary" },
            { label: "Contact", href: "/contact", variant: "neutral" }
          ],
          meta: [
            { label: "Location", value: "Brazil" },
            { label: "Timezone", value: "UTC-3" },
            { label: "Status", value: "Open to opportunities" }
          ],
          stackTitle: "Stack snapshot",
          stack: ["Kubernetes", "Terraform", "AWS · Huawei Cloud", "Argo CD · GitLab CI", "HashiCorp Vault", "Prometheus · Grafana", "Linux"],
          focusTitle: "Current focus",
          focus: [
            { title: "Platform", description: "Kubernetes with Terraform" },
            { title: "GitOps", description: "Argo CD and Helm" },
            { title: "CI/CD", description: "Pipelines and container images" },
            { title: "Operations", description: "Prometheus, Grafana and Zabbix" }
          ]
        },
        about: {
          title: "DevOps and Platform Engineer",
          intro: "About 3 years in DevOps and 8 in IT, mostly in the public sector. In 2026 my focus shifted to platform engineering: Kubernetes, Terraform and GitOps.",
          details: [
            "At the Ministry of Labor and Employment, I designed and built a Kubernetes platform on Huawei Cloud with Terraform, with development and staging live, and operated workloads on AWS EKS, including production, with Argo CD. In parallel, as a Platform Engineer at a global IT services provider, I wrote, with AI assistance, the AWS infrastructure for an AWX platform and applied its prototype.",
            "Before that, I built Azure DevOps pipelines with deployment to OpenShift at the National Mining Agency and customized the Central Bank of Brazil's IT service management system in JavaScript, with integrations through REST APIs."
          ],
          stack: ["Kubernetes", "Terraform", "AWS · Huawei Cloud", "Argo CD · GitLab CI", "HashiCorp Vault", "Prometheus · Grafana", "Linux"],
          timelineTitle: "Professional journey",
          timeline: [
            {
              period: "2021 - 2024",
              company: "Central Bank of Brazil",
              role: "Backend development and ITSM systems"
            },
            {
              period: "2024 - 2025",
              company: "National Mining Agency (ANM)",
              role: "Azure DevOps pipelines and OpenShift deployments"
            },
            {
              period: "2026",
              company: "Ministry of Labor and Employment (MTE)",
              role: "Kubernetes platform, GitOps and Linux applications"
            },
            {
              period: "2026",
              company: "Global IT services provider",
              role: "Platform engineering on AWS, in parallel"
            }
          ],
          workflowTitle: "How I work",
          workflow: [
            {
              title: "Operational clarity",
              description: "I split what belongs to Terraform (what the cloud API creates) from what belongs to GitOps (what the Kubernetes API creates), and moved the in-cluster services to Argo CD."
            },
            {
              title: "Practical automation",
              description: "I developed a Python monitor that reads the ITSM ticket queue, tracks SLAs and alerts the team in its chat."
            },
            {
              title: "Useful documentation",
              description: "I drafted, with AI assistance, runbooks for L3 operators on Argo CD drift, rollbacks and pipeline failures. The first ones are already validated or in use."
            },
            {
              title: "Cross-team support",
              description: "I assessed and documented the CI/CD standard and the onboarding path for development teams."
            }
          ],
          cta: {
            text: "Explore the technical details in my resume, review selected projects, or get in touch directly.",
            links: [
              { label: "View resume", href: "/resume" },
              { label: "See projects", href: "/projects" },
              { label: "Contact me", href: "/contact" }
            ]
          }
        },
        contact: {
          title: "Contact",
          intro: "For professional opportunities, technical collaboration or direct contact, use any of the channels below.",
          availability: "Open to opportunities in DevOps, platform engineering, Kubernetes and cloud.",
          responseNote: "Best channels: email or LinkedIn.",
          items: [
            { group: "Primary", label: "Email", value: "thiagoo.cabral@gmail.com", href: "mailto:thiagoo.cabral@gmail.com", copyValue: "thiagoo.cabral@gmail.com" },
            { group: "Direct", label: "Phone", value: "+55 66 99956-4016", href: "tel:+5566999564016", copyValue: "+5566999564016" },
            { group: "Professional", label: "LinkedIn", value: "linkedin.com/in/thiagoocabral", href: "https://www.linkedin.com/in/thiagoocabral/" },
            { group: "Code", label: "GitHub", value: "github.com/Larbaco", href: "https://github.com/Larbaco" },
            { group: "Website", label: "Website", value: "larbaco.com", href: "https://larbaco.com" }
          ]
        },
      }
    },
    pt: {
      meta: {
        titles: {
          "/": "Thiago Cabral | Engenheiro DevOps e de Plataforma",
          "/projects": "Projetos | Thiago Cabral",
          "/about": "Sobre | Thiago Cabral",
          "/contact": "Contato | Thiago Cabral",
          "/resume": "Currículo | Thiago Cabral",
          "/hidden-resume": "Currículo - Thiago Oliveira Cabral"
        },
        notFoundTitle: "Página não encontrada | Thiago Cabral",
        description: "Engenheiro DevOps e de plataforma com cerca de 3 anos em DevOps e 8 em TI: Kubernetes, Terraform, AWS, Huawei Cloud, GitOps e CI/CD."
      },
      menu: {
        home: "INÍCIO",
        projects: "PROJETOS",
        about: "SOBRE",
        contact: "CONTATO",
        resume: "CURRÍCULO"
      },
      footer: {
        madeBy: "Feito por"
      },
      ui: {
        openMenu: "Abrir menu",
        closeMenu: "Fechar menu",
        printFormat: "Ver versão para impressão",
        skipToContent: "Pular para o conteúdo"
      },
      content: {
        notFound: {
          title: "Página não encontrada",
          text: "Este endereço não existe ou mudou.",
          link: "Ir para o início"
        },
        home: {
          quote: "A vida é fluida e passageira, devemos dar o nosso melhor em tudo que fazemos.",
          name: "Thiago Cabral",
          role: "Engenheiro DevOps e de Plataforma",
          summary: "Cerca de 3 anos em DevOps e 8 em TI. Construí uma plataforma Kubernetes na Huawei Cloud (desenvolvimento e homologação) com Terraform e Argo CD, operei cargas de trabalho em produção no AWS EKS e criei pipelines de CI/CD em órgãos federais.",
          ctas: [
            { label: "Currículo", href: "/resume", variant: "primary" },
            { label: "Projetos", href: "/projects", variant: "secondary" },
            { label: "Contato", href: "/contact", variant: "neutral" }
          ],
          meta: [
            { label: "Localização", value: "Brasil" },
            { label: "Fuso", value: "UTC-3" },
            { label: "Status", value: "Aberto a oportunidades" }
          ],
          stackTitle: "Stack principal",
          stack: ["Kubernetes", "Terraform", "AWS · Huawei Cloud", "Argo CD · GitLab CI", "HashiCorp Vault", "Prometheus · Grafana", "Linux"],
          focusTitle: "Foco atual",
          focus: [
            { title: "Plataforma", description: "Kubernetes com Terraform" },
            { title: "GitOps", description: "Argo CD e Helm" },
            { title: "CI/CD", description: "Pipelines e imagens de contêiner" },
            { title: "Operação", description: "Prometheus, Grafana e Zabbix" }
          ]
        },
        about: {
          title: "Engenheiro DevOps e de Plataforma",
          intro: "Cerca de 3 anos em DevOps e 8 em TI, a maior parte no setor público. Em 2026 o foco passou a ser engenharia de plataforma: Kubernetes, Terraform e GitOps.",
          details: [
            "No Ministério do Trabalho e Emprego, projetei e construí com Terraform uma plataforma Kubernetes na Huawei Cloud, com desenvolvimento e homologação no ar, e operei cargas de trabalho no AWS EKS, inclusive em produção, com Argo CD. Em paralelo, como Engenheiro de Plataforma em um provedor global de serviços de TI, escrevi, com apoio de IA, a infraestrutura AWS de uma plataforma AWX e apliquei o protótipo.",
            "Antes, construí pipelines no Azure DevOps com deploy em OpenShift na Agência Nacional de Mineração e customizei o sistema de gestão de serviços de TI do Banco Central do Brasil em JavaScript, com integrações por APIs REST."
          ],
          stack: ["Kubernetes", "Terraform", "AWS · Huawei Cloud", "Argo CD · GitLab CI", "HashiCorp Vault", "Prometheus · Grafana", "Linux"],
          timelineTitle: "Jornada profissional",
          timeline: [
            {
              period: "2021 - 2024",
              company: "Banco Central do Brasil",
              role: "Desenvolvimento backend e sistemas ITSM"
            },
            {
              period: "2024 - 2025",
              company: "Agência Nacional de Mineração (ANM)",
              role: "Pipelines no Azure DevOps e deploy em OpenShift"
            },
            {
              period: "2026",
              company: "Ministério do Trabalho e Emprego (MTE)",
              role: "Plataforma Kubernetes, GitOps e aplicações Linux"
            },
            {
              period: "2026",
              company: "Provedor global de serviços de TI",
              role: "Engenharia de plataforma na AWS, em paralelo"
            }
          ],
          workflowTitle: "Como trabalho",
          workflow: [
            {
              title: "Clareza operacional",
              description: "Separei o que é do Terraform (o que a API da nuvem cria) do que é do GitOps (o que a API do Kubernetes cria) e movi os serviços internos do cluster para o Argo CD."
            },
            {
              title: "Automação pragmática",
              description: "Desenvolvi em Python um monitor que lê a fila de chamados do ITSM, acompanha o SLA e avisa a equipe no chat."
            },
            {
              title: "Documentação útil",
              description: "Redigi, com apoio de IA, runbooks para operadores de nível 3 sobre drift no Argo CD, rollback e falhas de pipeline. Os primeiros já estão validados ou em uso."
            },
            {
              title: "Apoio entre times",
              description: "Avaliei e documentei o padrão de CI/CD e o caminho de entrada das equipes de desenvolvimento."
            }
          ],
          cta: {
            text: "Veja os detalhes técnicos no currículo, confira projetos selecionados ou entre em contato diretamente.",
            links: [
              { label: "Ver currículo", href: "/resume" },
              { label: "Ver projetos", href: "/projects" },
              { label: "Contato", href: "/contact" }
            ]
          }
        },
        contact: {
          title: "Contato",
          intro: "Para oportunidades profissionais, colaboração técnica ou contato direto, use qualquer um dos canais abaixo.",
          availability: "Aberto a oportunidades em DevOps, engenharia de plataforma, Kubernetes e nuvem.",
          responseNote: "Melhores canais: e-mail ou LinkedIn.",
          items: [
            { group: "Principal", label: "E-mail", value: "thiagoo.cabral@gmail.com", href: "mailto:thiagoo.cabral@gmail.com", copyValue: "thiagoo.cabral@gmail.com" },
            { group: "Direto", label: "Telefone", value: "+55 66 99956-4016", href: "tel:+5566999564016", copyValue: "+5566999564016" },
            { group: "Profissional", label: "LinkedIn", value: "linkedin.com/in/thiagoocabral", href: "https://www.linkedin.com/in/thiagoocabral/" },
            { group: "Código", label: "GitHub", value: "github.com/Larbaco", href: "https://github.com/Larbaco" },
            { group: "Site", label: "Site", value: "larbaco.com", href: "https://larbaco.com" }
          ]
        },
      }
    }
  }
};

function App() {
  const [language, setLanguage] = useState(readLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    saveLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, translations: APP_CONFIG.translations }}>
      <Router>
        <PageMeta />
        <RouteReset onChange={closeMenu} />
        <Routes>
          <Route path="/hidden-resume" element={<HiddenResume />} />
          <Route path="/*" element={
            <div className="main-div">
              <a className="skip-link" href="#content">{APP_CONFIG.translations[language].ui.skipToContent}</a>
              {/* Header Section */}
          <div className="topSide">
            <nav className="navbar">
              <div className="navbar-brand">
                <Link to="/">
                  <div className="status-dot"></div>
                  <img src={logo} alt={APP_CONFIG.meta.siteName} style={{ height: '30px', width: 'auto' }} />
                </Link>
              </div>

              <button
                ref={menuToggleRef}
                type="button"
                className="nav-toggle"
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
                aria-label={APP_CONFIG.translations[language].ui[menuOpen ? 'closeMenu' : 'openMenu']}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
              </button>

              <ul
                id="primary-navigation"
                className={`navbar-nav ${menuOpen ? 'is-open' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <li>
                  <NavLink to="/" name="home" />
                </li>
                <li>
                  <NavLink to="/projects" name="projects" />
                </li>
                <li>
                  <NavLink to="/about" name="about" />
                </li>
                <li>
                  <NavLink to="/contact" name="contact" />
                </li>
                <li>
                  <NavLink to="/resume" name="resume" />
                </li>
              </ul>

              <div className="language-flags">
                <button
                  className={`flag-btn ${language === 'en' ? 'active' : ''}`}
                  onClick={() => handleLanguageChange('en')}
                  aria-label="English"
                  aria-pressed={language === 'en'}
                  lang="en"
                >
                  <img
                    src={usFlag}
                    alt="US"
                    className="flag-img"
                  />
                </button>
                <button
                  className={`flag-btn ${language === 'pt' ? 'active' : ''}`}
                  onClick={() => handleLanguageChange('pt')}
                  aria-label="Português"
                  aria-pressed={language === 'pt'}
                  lang="pt"
                >
                  <img
                    src={brFlag}
                    alt="PT"
                    className="flag-img"
                  />
                </button>
              </div>
            </nav>
          </div>

          <main id="content" className="bottomSide" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
        } />
        </Routes>
      </Router>
    </LanguageContext.Provider>
  );
}

export default App;
