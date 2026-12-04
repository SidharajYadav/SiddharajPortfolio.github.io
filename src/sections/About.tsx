import profilePhoto from '../assets/profile.webp';
import { profile } from '../data/profile';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="about container">
        <figure className="about__photo">
          <div className="fig print">
            <img
              src={profilePhoto}
              alt={`Portrait of ${profile.name}`}
              width={336}
              height={420}
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>

        <div className="about__body">
          <h2 id="about-title">Engineer who ships end to end</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className="figures">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
