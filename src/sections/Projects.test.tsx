import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import { Projects } from './Projects';

const renderedTitles = () =>
  within(screen.getByRole('region', { name: 'Selected work' }))
    .getAllByRole('article')
    .map((card) => within(card).getByRole('heading', { level: 3 }).textContent);

describe('Projects section', () => {
  it('shows every project by default', () => {
    render(<Projects />);
    expect(renderedTitles()).toHaveLength(profile.projects.length);
  });

  it('filters cards when a category is selected', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    const aiButton = screen.getByRole('button', { name: 'AI' });
    await user.click(aiButton);

    const aiTitles = profile.projects.filter((p) => p.category === 'ai').map((p) => p.title);
    expect(aiButton).toHaveAttribute('aria-pressed', 'true');
    expect(renderedTitles().sort()).toEqual([...aiTitles].sort());
  });
});
