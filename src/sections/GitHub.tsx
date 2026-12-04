import { profile } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useGithub } from '../hooks/useGithub';
import { githubUsername, languageCount, pickRecentRepos } from '../lib/github';

const REPO_COUNT = 6;
const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' });

const profileLink = profile.socials.find((social) => social.platform === 'github');
const username = profileLink ? githubUsername(profileLink.url) : null;

/** Live numbers and the most recently pushed repositories, read from the public GitHub API on load. */
export function GitHub() {
  const state = useGithub(username);
  if (!profileLink || !username) return null;

  return (
    <section id="github" aria-labelledby="github-title" className="section section--band">
      <div className="container">
        <SectionHeading
          id="github-title"
          title="Live from GitHub"
          description="Read from the public GitHub API when the page loads, so it is never out of date."
        />

        {state.status === 'loading' && (
          <p className="gh__note" role="status">
            Loading from GitHub…
          </p>
        )}

        {state.status === 'error' && (
          <p className="gh__note" role="status">
            GitHub did not respond just now.{' '}
            <a
              href={profileLink.url}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the profile at github.com/{username}
            </a>
            .
          </p>
        )}

        {state.status === 'ready' && (
          <>
            <dl className="gh__figures">
              <div>
                <dt>Public repositories</dt>
                <dd>{state.data.user.public_repos}</dd>
              </div>
              <div>
                <dt>Languages across them</dt>
                <dd>{languageCount(state.data.repos)}</dd>
              </div>
              <div>
                <dt>On GitHub since</dt>
                <dd>{new Date(state.data.user.created_at).getUTCFullYear()}</dd>
              </div>
            </dl>

            <ol className="gh__repos" aria-label="Recently updated repositories">
              {pickRecentRepos(state.data.repos, REPO_COUNT).map((repo) => (
                <li key={repo.id}>
                  <a
                    href={repo.html_url}
                    className="gh__name"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                  </a>
                  <p className="gh__desc">{repo.description ?? 'No description yet.'}</p>
                  <span className="measured">{repo.language ?? 'n/a'}</span>
                  <span className="measured">
                    {month.format(new Date(repo.pushed_at))}
                    {repo.stargazers_count > 0 && `, ${repo.stargazers_count} stars`}
                  </span>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </section>
  );
}
