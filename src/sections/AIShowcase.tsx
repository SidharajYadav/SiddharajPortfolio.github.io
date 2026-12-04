import { profile } from '../data/profile';
import { filterProjects } from '../lib/projects';
import { ProjectPanel } from '../components/ProjectCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Model3D } from '../components/Model3D';
import { AI_TILE_TINTS } from '../lib/tints';

const aiProjects = filterProjects(profile.projects, 'ai').filter((project) => project.featured);
const aiToolkit = profile.skillGroups.find((group) => group.id === 'ai')?.skills ?? [];

export function AIShowcase() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="section section--band">
      <div className="container">
        <SectionHeading
          id="ai-title"
          title="Building with AI"
          description="Experiments and tools where language and image models do the heavy lifting, from automated job applications to generative media."
        />

        <ul className="toolkit measured" aria-label="AI toolkit">
          {aiToolkit.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div className="panels bento">
          {aiProjects.map((project, index) => (
            <ProjectPanel
              key={project.id}
              project={project}
              tint={AI_TILE_TINTS[index % AI_TILE_TINTS.length]}
              media={index === 0 ? <Model3D kind="network" className="panel__model" /> : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
