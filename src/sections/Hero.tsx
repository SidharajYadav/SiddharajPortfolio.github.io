import { profile } from '../data/profile';
import { ButtonLink } from '../components/ui/Button';
import { Career } from '../components/Career';
import { Model3D } from '../components/Model3D';

/** The title block of the sheet: the owner's real current role, taken from the first experience entry. */
export function Hero() {
  const current = profile.experience[0];
  if (!current) return null;
  const links = profile.socials.filter((social) => social.platform !== 'email');
  const years = profile.stats.find((stat) => stat.label === 'Years experience')?.value;

  return (
    <section id="top" aria-label="Introduction" className="hero">
      <Model3D kind="knot" className="hero__model" />
      <div className="hero__inner container">
        <h1>{profile.name}</h1>

        <div className="hero__head">
          <p className="lead">{profile.headline}</p>
          <div className="hero__actions">
            <ButtonLink href="#projects">View projects</ButtonLink>
            <ButtonLink href={profile.resumeUrl} variant="ghost" external>
              Resume
            </ButtonLink>
          </div>
          <ul className="hero__links">
            {links.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.url}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="record" aria-labelledby="record-title">
          <h2 id="record-title" className="record__title">
            Currently
          </h2>
          <dl>
            <div>
              <dt>Company</dt>
              <dd>{current.organization}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{current.role}</dd>
            </div>
            {current.period && (
              <div>
                <dt>Period</dt>
                <dd className="measured">{current.period}</dd>
              </div>
            )}
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {years && (
        <div className="hero__foot container">
          <Career experience={profile.experience} years={years} />
        </div>
      )}
    </section>
  );
}
