import { useMemo, useState } from 'react';
import { profile } from '../data/profile';
import { filterProjects, PROJECT_FILTERS, type ProjectFilter } from '../lib/projects';
import { ProjectRow } from '../components/ProjectCard';
import { SectionHeading } from '../components/ui/SectionHeading';

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const visible = useMemo(() => filterProjects(profile.projects, filter), [filter]);

  const captured = profile.projects.filter((project) => project.image);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container">
        <SectionHeading
          id="projects-title"
          title="Selected work"
          description="Production apps, AI experiments and data projects. Public ones link to the source."
        />

        {captured.length > 0 && (
          <div className="showcase">
            {captured.map((project) => (
              <figure key={project.id} className="showcase__item">
                <div className="fig print">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? ''}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="showcase__title">{project.title}</span>
                  <span className="label">{project.summary}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Live demo<span className="visually-hidden"> of {project.title}</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="segmented" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.id === filter}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} projects
        </p>

        <ul className="work-index" style={{ marginTop: 'var(--space-xl)' }}>
          {visible.map((project) => (
            <li key={project.id}>
              <ProjectRow project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
