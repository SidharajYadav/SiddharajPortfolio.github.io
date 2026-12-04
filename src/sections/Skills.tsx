import { lazy, Suspense, useMemo, useState } from 'react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useCanRender3D } from '../hooks/useCanRender3D';
import { useInView } from '../hooks/useInView';
import { useScenePalette } from '../hooks/useScenePalette';
import { tintForGroup } from '../lib/tints';

// The 3D chunk (three.js) loads only when the stack map is on screen and the device can draw it.
const StackMap = lazy(() => import('../three/StackMap'));

/** A draggable globe of every tool, grouped by area. The lists below carry the same content as text. */
function StackMapPanel() {
  const canRender3D = useCanRender3D();
  const { ref, inView } = useInView<HTMLDivElement>('160px');
  const [selected, setSelected] = useState<string | null>(null);
  const palette = useScenePalette();
  const interactive = useMemo(() => window.matchMedia?.('(pointer: fine)').matches ?? false, []);

  if (!canRender3D) return null;

  return (
    <figure className="stackmap">
      <div
        ref={ref}
        className="stackmap__stage"
        aria-hidden="true"
        data-cursor={interactive ? 'drag' : undefined}
      >
        {palette && (
          <Suspense fallback={null}>
            <StackMap
              active={inView}
              groups={profile.skillGroups}
              selected={selected}
              palette={palette}
              interactive={interactive}
            />
          </Suspense>
        )}
      </div>
      <figcaption className="stackmap__bar">
        <span>
          {interactive
            ? 'Drag to turn it. Pick an area to light it up.'
            : 'Pick an area to light it up.'}
        </span>
        <div className="segmented" role="group" aria-label="Highlight tools by area">
          {profile.skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-pressed={selected === group.id}
              onClick={() => setSelected((current) => (current === group.id ? null : group.id))}
            >
              {group.title}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container">
        <SectionHeading
          id="skills-title"
          title="Tools I reach for"
          description="From typed React front ends to Python services and LLM integrations."
        />

        <StackMapPanel />

        <div className="panels skills-panels">
          {profile.skillGroups.map((group) => (
            <section
              key={group.id}
              className={['panel', 'tint', `tint--${tintForGroup(group.id)}`].join(' ')}
              aria-labelledby={`skills-${group.id}`}
            >
              <h3 id={`skills-${group.id}`}>{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
