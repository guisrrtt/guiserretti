import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export function ProjectCard({ project }) {
  return (
    <article className="group rounded border border-slate-800 bg-slate-900/40 p-5 transition hover:border-slate-700 hover:bg-slate-900/70">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300">
            {project.name}
          </h3>
          <p className="mt-3 leading-7 text-slate-400">{project.description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir repositório do projeto ${project.name}`}
              className="text-slate-400 transition hover:text-cyan-300 focus:outline-none focus-visible:shadow-focus"
            >
              <Github size={20} />
            </a>
          )}
          {project.deployUrl && (
            <a
              href={project.deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir deploy do projeto ${project.name}`}
              className="text-slate-400 transition hover:text-cyan-300 focus:outline-none focus-visible:shadow-focus"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-300"
          >
            {technology}
          </li>
        ))}
      </ul>
    </article>
  );
}
