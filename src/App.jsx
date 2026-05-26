import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { profile } from './data/profileData';
import { projects } from './data/projectsData';
import { skills } from './data/skillsData';
import { ProjectCard } from './components/ProjectCard';
import { SkillGroup } from './components/SkillGroup';
import { SocialLink } from './components/SocialLink';
import { Spotlight } from './components/Spotlight';

const sections = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
];

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

function App() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const observerOptions = useMemo(
    () => ({
      root: null,
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0,
    }),
    [],
  );

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);

      if (visibleEntry) {
        setActiveSection(visibleEntry.target.id);
      }
    }, observerOptions);

    sections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [observerOptions]);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-ink-950 text-slate-400 antialiased selection:bg-cyan-300 selection:text-slate-950">
      <Spotlight />

      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 md:px-10 lg:flex-row lg:gap-14 lg:px-12 lg:py-0">
        <header className="z-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-20">
          <div>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  {profile.availability}
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-normal text-slate-100 sm:text-5xl">
                  {profile.name}
                </h1>
                <h2 className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">
                  {profile.role}
                </h2>
                <p className="mt-4 max-w-sm leading-7 text-slate-400">
                  {profile.tagline}
                </p>
              </div>

              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-slate-700 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 focus:outline-none focus-visible:shadow-focus lg:hidden"
                aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((current) => !current)}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            <nav
              className={`${isMenuOpen ? 'grid' : 'hidden'} mt-8 gap-4 lg:grid`}
              aria-label="Navegação principal"
            >
              {sections.map((section) => {
                const isActive = activeSection === section.id;

                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={handleNavClick}
                    className={`group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] transition ${
                      isActive ? 'text-slate-100' : 'text-slate-500 hover:text-slate-200'
                    }`}
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        isActive
                          ? 'w-16 bg-cyan-300'
                          : 'w-8 bg-slate-600 group-hover:w-12 group-hover:bg-slate-300'
                      }`}
                    />
                    {section.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button-primary" href="#projetos">
                Ver Projetos
              </a>
              <a className="button-secondary" href={profile.resumeUrl}>
                <ArrowDownToLine size={18} />
                Baixar Currículo
              </a>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-5 lg:mt-0">
            {profile.socials.map((social) => (
              <SocialLink
                key={social.label}
                href={social.href}
                label={social.label}
                icon={iconMap[social.icon]}
              />
            ))}
          </div>
        </header>

        <main className="z-10 pt-14 lg:w-[58%] lg:py-20">
          <section id="sobre" className="scroll-mt-20 py-12 lg:py-0 lg:pb-24">
            <h2 className="section-title">Sobre mim</h2>
            <div className="space-y-5 leading-7">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="habilidades" className="scroll-mt-20 py-12 lg:py-24">
            <h2 className="section-title">Habilidades</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((group) => (
                <SkillGroup key={group.category} group={group} />
              ))}
            </div>
          </section>

          <section id="projetos" className="scroll-mt-20 py-12 lg:py-24">
            <h2 className="section-title">Projetos em destaque</h2>
            <div className="grid gap-5">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </section>

          <footer id="contato" className="scroll-mt-20 py-12 lg:py-24">
            <h2 className="section-title">Contato</h2>
            <p className="max-w-xl leading-7">
              Estou aberto a oportunidades de estágio, posições júnior e
              colaborações em produtos que valorizem qualidade técnica,
              aprendizado contínuo e impacto real.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="button-primary" href={`mailto:${profile.email}`}>
                Enviar e-mail
              </a>
              <a
                className="button-secondary"
                href={profile.socials.find((social) => social.icon === 'linkedin')?.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
