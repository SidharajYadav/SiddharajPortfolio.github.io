import { useEffect, useState } from 'react';
import type { GithubRepo, GithubSnapshot, GithubUser } from '../lib/github';

export type GithubState =
  { status: 'loading' } | { status: 'ready'; data: GithubSnapshot } | { status: 'error' };

const API = 'https://api.github.com';
const CACHE_MINUTES = 10;

interface CachedSnapshot {
  savedAt: number;
  data: GithubSnapshot;
}

function readCache(key: string): GithubSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const cached = JSON.parse(raw) as CachedSnapshot;
    return Date.now() - cached.savedAt < CACHE_MINUTES * 60_000 ? cached.data : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: GithubSnapshot) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // Storage can be unavailable; the data still shows for this visit.
  }
}

/**
 * Loads the public profile and repositories for one account from the GitHub API.
 * The unauthenticated API allows 60 requests an hour per visitor, so a result is kept for ten minutes.
 */
export function useGithub(username: string | null): GithubState {
  const [state, setState] = useState<GithubState>(() => {
    const cached = username ? readCache(`github:${username}`) : null;
    return cached ? { status: 'ready', data: cached } : { status: 'loading' };
  });

  useEffect(() => {
    if (!username) return;
    const key = `github:${username}`;
    if (readCache(key)) return;

    const controller = new AbortController();
    const get = async <T>(path: string): Promise<T> => {
      const response = await fetch(`${API}${path}`, {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
      return (await response.json()) as T;
    };

    Promise.all([
      get<GithubUser>(`/users/${username}`),
      get<GithubRepo[]>(`/users/${username}/repos?per_page=100&sort=pushed&type=owner`),
    ])
      .then(([user, repos]) => {
        const data = { user, repos };
        writeCache(key, data);
        setState({ status: 'ready', data });
      })
      .catch((error: unknown) => {
        if ((error as { name?: string }).name !== 'AbortError') setState({ status: 'error' });
      });

    return () => controller.abort();
  }, [username]);

  return state;
}
