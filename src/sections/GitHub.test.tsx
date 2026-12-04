import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GitHub } from './GitHub';

const user = { public_repos: 52, followers: 2, created_at: '2022-03-01T00:00:00Z', html_url: '' };
const repos = [
  {
    id: 1,
    name: 'portfolio-site',
    html_url: 'https://github.com/x/portfolio-site',
    description: 'My portfolio',
    language: 'TypeScript',
    stargazers_count: 0,
    pushed_at: '2026-01-10T00:00:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'someone-elses-fork',
    html_url: 'https://github.com/x/someone-elses-fork',
    description: null,
    language: 'Go',
    stargazers_count: 9,
    pushed_at: '2026-02-10T00:00:00Z',
    fork: true,
  },
];

const respond = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body)));

describe('GitHub section', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows live figures and own repositories once the API answers', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) => respond(url.includes('/repos') ? repos : user)),
    );
    render(<GitHub />);

    expect(await screen.findByText('52')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'portfolio-site' })).toHaveAttribute(
      'href',
      'https://github.com/x/portfolio-site',
    );
    expect(screen.queryByText('someone-elses-fork')).not.toBeInTheDocument();
  });

  it('falls back to a link to the profile when the API fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('offline'))),
    );
    render(<GitHub />);

    expect(await screen.findByText(/GitHub did not respond/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /github\.com\/SidharajYadav/ })).toBeInTheDocument();
  });
});
