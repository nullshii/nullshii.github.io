import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { projects } from './content/projects';
import { profile } from './content/profile';

describe('<App />', () => {
  it('shows name, title and headline in the requested language', () => {
    render(<App locale="az" />);
    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByText(profile.headline.az)).toBeInTheDocument();
    expect(screen.getByText(/Gəncə, Azərbaycan/)).toBeInTheDocument();
  });

  it('links every nav anchor to a section that exists', () => {
    const { container } = render(<App locale="en" />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const links = within(nav).getAllByRole('link');
    expect(links.length).toBe(6);
    for (const link of links) {
      const id = link.getAttribute('href')!.replace('#', '');
      expect(container.querySelector(`section#${id}`), id).not.toBeNull();
    }
  });

  it('renders every project card, featured first', () => {
    render(<App locale="en" />);
    const cards = screen.getAllByTestId('project-card');
    expect(cards).toHaveLength(projects.length);
    const featuredCount = projects.filter((p) => p.featured).length;
    cards.slice(0, featuredCount).forEach((c) => expect(c).toHaveAttribute('data-featured', 'true'));
  });

  it('shows Finance Reports as closed source with an architecture diagram and no code link', () => {
    render(<App locale="en" />);
    const card = screen.getAllByTestId('project-card').find((c) => c.dataset.project === 'finance-reports')!;
    expect(within(card).getByText('Closed source')).toBeInTheDocument();
    expect(within(card).getByRole('img', { name: /architecture/i })).toBeInTheDocument();
    expect(within(card).queryByRole('link')).toBeNull();
    expect(within(card).queryByText(/40 h/)).toBeNull();
  });

  it('shows no screenshot placeholder on cards without media', () => {
    render(<App locale="en" />);
    expect(screen.queryByText(/coming soon/i)).toBeNull();
    const heartrate = screen
      .getAllByTestId('project-card')
      .find((c) => c.dataset.project === 'heartrate-osc')!;
    expect(heartrate.querySelector('img, figure')).toBeNull();
  });

  it('offers only email and LinkedIn in the contact section, no phone', () => {
    const { container } = render(<App locale="en" />);
    const contact = container.querySelector('section#contact') as HTMLElement;
    const hrefs = within(contact)
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([`mailto:${profile.email}`, profile.linkedin]);
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
  });

  it('has hero buttons for Contact, LinkedIn and GitHub', () => {
    const { container } = render(<App locale="en" />);
    const hero = container.querySelector('#top') as HTMLElement;
    expect(within(hero).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(within(hero).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', profile.linkedin);
    expect(within(hero).getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', profile.github);
  });

  it('opens external links safely in a new tab', () => {
    const { container } = render(<App locale="en" />);
    const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]')];
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a.target).toBe('_blank');
      expect(a.rel).toContain('noopener');
    }
  });

  it('renders the language switcher with the current language marked', () => {
    render(<App locale="ru" />);
    const switcher = screen.getByRole('navigation', { name: 'Язык' });
    const links = within(switcher).getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/en/', '/az/', '/ru/']);
    expect(within(switcher).getByRole('link', { current: 'page' })).toHaveAttribute('href', '/ru/');
  });

  it('remembers the language the visitor picks', async () => {
    render(<App locale="en" />);
    const link = within(screen.getByRole('navigation', { name: 'Language' })).getByRole('link', {
      name: /Azərbaycanca/,
    });
    link.addEventListener('click', (e) => e.preventDefault()); // jsdom cannot navigate
    await userEvent.click(link);
    expect(localStorage.getItem('locale')).toBe('az');
  });

  it('switches theme between light, dark and system', async () => {
    render(<App locale="en" />);
    const group = screen.getByRole('group', { name: 'Theme' });
    await userEvent.click(within(group).getByRole('button', { name: 'Dark' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(within(group).getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(within(group).getByRole('button', { name: 'Light' }));
    expect(document.documentElement).not.toHaveClass('dark');

    await userEvent.click(within(group).getByRole('button', { name: 'System' }));
    expect(localStorage.getItem('theme')).toBe('system');
    expect(document.documentElement.dataset.theme).toBe('system');
  });

  it('shows the footer stack line without a CI badge', () => {
    const { container } = render(<App locale="en" />);
    expect(screen.getByText(/Built with Vite, React, TypeScript, Tailwind/)).toBeInTheDocument();
    expect(container.querySelector('footer img')).toBeNull();
  });
});
