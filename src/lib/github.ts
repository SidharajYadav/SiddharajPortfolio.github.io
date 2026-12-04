export interface GithubUser {
  public_repos: number;
  followers: number;
  created_at: string;
  html_url: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface GithubSnapshot {
  user: GithubUser;
  repos: GithubRepo[];
}

/** The account name from a profile URL such as https://github.com/SidharajYadav. */
export function githubUsername(profileUrl: string): string | null {
  try {
    const [name] = new URL(profileUrl).pathname.split('/').filter(Boolean);
    return name ?? null;
  } catch {
    return null;
  }
}

/** Own (non-fork) repositories, most recently pushed first. */
export function pickRecentRepos(repos: GithubRepo[], count: number): GithubRepo[] {
  return repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
    .slice(0, count);
}

/** How many different primary languages the account's own repositories use. */
export function languageCount(repos: GithubRepo[]): number {
  return new Set(repos.filter((repo) => !repo.fork && repo.language).map((repo) => repo.language))
    .size;
}
