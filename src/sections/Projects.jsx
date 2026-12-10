import Reveal from '../components/Reveal.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { useLang } from '../context.jsx';
import { projects } from '../data.js';

export default function Projects() {
  const { t } = useLang();

  return (
    <section id="projects" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <h2 className="section-title">{t('projects_title')}</h2>
        <p className="mt-3 text-muted">{t('projects_sub')}</p>
      </Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 3) * 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
