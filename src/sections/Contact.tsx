import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { Button, ButtonLink } from '../components/ui/Button';
import { Model3D } from '../components/Model3D';

type CopyState = 'idle' | 'copied' | 'failed';

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  const copyLabel = { idle: 'Copy email', copied: 'Copied', failed: 'Copy failed' }[copyState];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section section--band">
      <div className="contact container">
        <div className="contact__head">
          <h2 id="contact-title">Let&apos;s build something great</h2>
          <p>
            Open to full-time roles, freelance work and interesting AI collaborations. The fastest
            way to reach me is email.
          </p>
          <Model3D kind="cube" className="contact__model" />
        </div>

        <div className="contact__actions">
          <a href={`mailto:${profile.email}`} className="mail">
            {profile.email}
          </a>
          <div className="contact__row">
            <ButtonLink href={`mailto:${profile.email}`}>Send an email</ButtonLink>
            <Button variant="ghost" onClick={copyEmail}>
              <span aria-live="polite">{copyLabel}</span>
            </Button>
          </div>
          <ul className="contact__row">
            {profile.socials
              .filter((social) => social.platform !== 'email')
              .map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
