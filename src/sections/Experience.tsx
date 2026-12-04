import { profile } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container">
        <SectionHeading id="experience-title" title="Where I've been building" />

        <ol className="rows">
          {profile.experience.map((item) => (
            <li key={item.id}>
              <div className="rows__who">
                <h3>{item.role}</h3>
                <p>{item.organization}</p>
                {item.period && <p className="measured">{item.period}</p>}
              </div>
              <ul className="rows__what">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="certs">
          <h3>Certifications</h3>
          <ul>
            {profile.certifications.map((cert) => (
              <li key={cert.id}>
                <span>{cert.name}</span>
                <span>{cert.issuer ?? ''}</span>
                <span className="measured">{cert.issued}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
