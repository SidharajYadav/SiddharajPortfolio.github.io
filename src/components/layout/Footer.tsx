import { profile } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <p className="site-footer__mast">{profile.name}</p>
        <ul className="site-footer__links">
          {profile.socials.map((social) => (
            <li key={social.platform}>
              <a
                href={social.url}
                className="text-link"
                target={social.platform === 'email' ? undefined : '_blank'}
                rel={social.platform === 'email' ? undefined : 'noopener noreferrer'}
              >
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="text-link">
              Back to top
            </a>
          </li>
        </ul>
        <p className="site-footer__legal">
          © {year} {profile.name}. Built with React, TypeScript and three.js.
        </p>
      </div>
    </footer>
  );
}
