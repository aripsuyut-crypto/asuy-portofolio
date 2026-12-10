import { ExternalLink, Github } from 'lucide-react';
import { useLang } from '../context.jsx';

export default function ProjectCard({ project }) {
  const { t, tr } = useLang();
  return (
    <article className="glow-hover flex h-full flex-col rounded-xl border border-line bg-surface p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <span className="shrink-0 rounded-full border border-accent/40 px-2.5 py-0.5 text-xs text-accent">
          {t('in_development')}
        </span>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted">{tr(project.desc)}</p>

      {/* Tombol hanya muncul jika link sudah diisi di data.js */}
      {(project.repo || project.demo) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="btn-ghost px-3 py-1.5 text-sm">
              <Github size={16} />
              {t('repo')}
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ghost px-3 py-1.5 text-sm">
              <ExternalLink size={16} />
              {t('demo')}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
