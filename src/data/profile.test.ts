import { describe, expect, it } from 'vitest';
import { CATEGORY_LABELS } from '../lib/projects';
import { profile } from './profile';

const isHttpsUrl = (value: string) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

const duplicates = (values: string[]) => values.filter((v, i) => values.indexOf(v) !== i);

describe('profile data', () => {
  it('has the core identity fields filled in', () => {
    expect(profile.name.trim()).not.toBe('');
    expect(profile.role.trim()).not.toBe('');
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(profile.resumeUrl).toMatch(/resume\.pdf$/);
    expect(profile.about.length).toBeGreaterThan(0);
  });

  it('lists dated experience and certifications', () => {
    expect(profile.experience.length).toBeGreaterThan(0);
    profile.experience.forEach((item) => expect(item.highlights.length).toBeGreaterThan(0));
    profile.certifications.forEach((cert) => {
      expect(cert.name.trim()).not.toBe('');
      expect(cert.issued.trim()).not.toBe('');
    });
  });

  it('uses unique ids for projects, skill groups and experience', () => {
    expect(duplicates(profile.projects.map((p) => p.id))).toEqual([]);
    expect(duplicates(profile.skillGroups.map((g) => g.id))).toEqual([]);
    expect(duplicates(profile.experience.map((e) => e.id))).toEqual([]);
  });

  it.each(profile.projects.map((p) => [p.id, p] as const))(
    'project %s is complete and any links are valid https URLs',
    (_, project) => {
      expect(project.title.trim()).not.toBe('');
      expect(project.summary.trim()).not.toBe('');
      expect(project.stack.length).toBeGreaterThan(0);
      expect(Object.keys(CATEGORY_LABELS)).toContain(project.category);
      // Client and private work may have no public link.
      [project.repoUrl, project.liveUrl]
        .filter((url): url is string => url !== undefined)
        .forEach((url) => expect(isHttpsUrl(url)).toBe(true));
    },
  );

  it('has at least one AI project for the AI Lab section', () => {
    expect(profile.projects.some((p) => p.category === 'ai')).toBe(true);
    expect(profile.skillGroups.some((g) => g.id === 'ai')).toBe(true);
  });

  it('has valid, unique social links with an email entry matching the profile email', () => {
    expect(duplicates(profile.socials.map((s) => s.platform))).toEqual([]);
    profile.socials.forEach((social) => {
      if (social.platform === 'email') {
        expect(social.url).toBe(`mailto:${profile.email}`);
      } else {
        expect(isHttpsUrl(social.url)).toBe(true);
      }
    });
  });

  it('has non-empty, unique orbit skills', () => {
    expect(profile.orbitSkills.length).toBeGreaterThan(0);
    expect(profile.orbitSkills.every((s) => s.trim() !== '')).toBe(true);
    expect(duplicates(profile.orbitSkills)).toEqual([]);
  });
});
