import { describe, expect, it } from 'vitest';
import { githubUsername, languageCount, pickRecentRepos, type GithubRepo } from './github';

const repo = (id: number, pushed_at: string, fork = false): GithubRepo => ({
  id,
  name: `repo-${id}`,
  html_url: `https://github.com/x/repo-${id}`,
  description: null,
  language: null,
  stargazers_count: 0,
  pushed_at,
  fork,
});

describe('pickRecentRepos', () => {
  it('drops forks, sorts by last push and limits the count', () => {
    const picked = pickRecentRepos(
      [
        repo(1, '2024-01-01T00:00:00Z'),
        repo(2, '2026-01-01T00:00:00Z', true),
        repo(3, '2025-06-01T00:00:00Z'),
      ],
      5,
    );
    expect(picked.map((r) => r.id)).toEqual([3, 1]);
    expect(
      pickRecentRepos([repo(1, '2024-01-01T00:00:00Z'), repo(3, '2025-06-01T00:00:00Z')], 1),
    ).toHaveLength(1);
  });
});

describe('githubUsername', () => {
  it('reads the account from a profile URL', () => {
    expect(githubUsername('https://github.com/SidharajYadav')).toBe('SidharajYadav');
  });

  it('is null for something that is not a URL', () => {
    expect(githubUsername('nope')).toBeNull();
  });
});

describe('languageCount', () => {
  it('counts distinct languages across own repositories only', () => {
    const withLanguage = (id: number, language: string | null, fork = false) => ({
      ...repo(id, '2025-01-01T00:00:00Z', fork),
      language,
    });
    expect(
      languageCount([
        withLanguage(1, 'Python'),
        withLanguage(2, 'Python'),
        withLanguage(3, 'TypeScript'),
        withLanguage(4, null),
        withLanguage(5, 'Go', true),
      ]),
    ).toBe(2);
  });
});
