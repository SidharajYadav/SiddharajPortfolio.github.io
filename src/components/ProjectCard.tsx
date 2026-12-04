import type { ReactNode } from 'react';
import type { Project } from '../data/types';
import { CATEGORY_LABELS } from '../lib/projects';
import type { Tint } from '../lib/tints';

function ProjectLinks({ project, className }: { project: Project; className: string }) {
  if (!project.repoUrl && !project.liveUrl) return null;
  return (
    <ul className={className}>
      {project.repoUrl && (
        <li>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            Code<span className="visually-hidden"> for {project.title}</span>
          </a>
        </li>
      )}
      {project.liveUrl && (
        <li>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            Live demo<span className="visually-hidden"> of {project.title}</span>
          </a>
        </li>
      )}
    </ul>
  );
}

/** One line of the work index: title, what it does, what it is built with, where to see it. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="work">
      <div className="work__title">
        <h3>{project.title}</h3>
        <div className="work__meta">
          <span className="label" data-category={project.category}>
            {CATEGORY_LABELS[project.category]}
          </span>
        </div>
      </div>
      <p className="work__summary">{project.summary}</p>
      <p className="work__stack measured" aria-label={`${project.title} tech stack`}>
        {project.stack.join(', ')}
      </p>
      <ProjectLinks project={project} className="work__links" />
    </article>
  );
}

/** A panel cut from the AI Lab surface. */
export function ProjectPanel({
  project,
  lead = false,
  media,
  tint,
}: {
  project: Project;
  lead?: boolean;
  /** Decorative media shown above the text, such as a 3D model. */
  media?: ReactNode;
  /** A deep hue for the tile in the dark colourway. */
  tint?: Tint;
}) {
  return (
    <article
      className={['panel', lead && 'panel--lead', tint && 'tint', tint && `tint--${tint}`]
        .filter(Boolean)
        .join(' ')}
    >
      {media}
      <h3>{project.title}</h3>
      <p className="panel__summary">{project.summary}</p>
      <p className="measured" aria-label={`${project.title} tech stack`}>
        {project.stack.join(', ')}
      </p>
      <ProjectLinks project={project} className="panel__links" />
    </article>
  );
}
