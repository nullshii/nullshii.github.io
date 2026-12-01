import { describe, expect, it } from 'vitest';
import { LOCALES } from '../i18n/locales';
import { ui } from '../i18n/ui';
import { experience } from './experience';
import { profile } from './profile';
import { orderProjects, projects } from './projects';
import { skills } from './skills';

/** Collects every string leaf of a value, with its path, for integrity checks. */
function leaves(value: unknown, path = ''): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  }
  return [];
}

describe('content integrity', () => {
  it('has no empty strings anywhere', () => {
    const all = leaves({ profile, experience, projects, skills, ui });
    const empty = all.filter(([, v]) => v.trim() === '').map(([p]) => p);
    expect(empty).toEqual([]);
  });

  it('gives every UI locale the same set of keys', () => {
    const keys = (l: (typeof LOCALES)[number]) => leaves(ui[l]).map(([p]) => p);
    for (const locale of LOCALES) expect(keys(locale)).toEqual(keys('en'));
  });

  it('translates the About text paragraph for paragraph', () => {
    for (const locale of LOCALES) expect(profile.about[locale]).toHaveLength(profile.about.en.length);
  });

  it('translates every experience bullet', () => {
    for (const role of experience) {
      for (const locale of LOCALES) {
        expect(role.bullets[locale], `${role.id}.${locale}`).toHaveLength(role.bullets.en.length);
      }
    }
  });

  it('lists the three roles newest first', () => {
    expect(experience.map((r) => r.id)).toEqual(['shahdag', 'freelance', 'grand-graphics']);
    const starts = experience.map((r) => r.start);
    expect([...starts].sort((a, b) => b - a)).toEqual(starts);
  });

  it('uses only https links for projects and profile', () => {
    const urls = [profile.linkedin, profile.github, ...projects.flatMap((p) => p.links.map((l) => l.href))];
    for (const url of urls) expect(new URL(url).protocol).toBe('https:');
  });

  it('has unique project ids and source links for every open project', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of projects.filter((p) => !p.closedSource)) {
      expect(
        p.links.some((l) => l.kind === 'source'),
        p.id,
      ).toBe(true);
    }
  });

  it('never links code for closed-source projects', () => {
    for (const p of projects.filter((p) => p.closedSource)) expect(p.links).toEqual([]);
  });

  it('keeps the 40 hours/week result on Finance Reports', () => {
    const finance = projects.find((p) => p.id === 'finance-reports');
    expect(finance?.metrics?.[0]?.en).toMatch(/40 h\/week/);
  });

  it('does not publish a phone number', () => {
    const text = leaves({ profile, experience, projects, skills, ui })
      .map(([, v]) => v)
      .join('\n');
    expect(text).not.toMatch(/\+994/);
  });
});

describe('orderProjects', () => {
  it('puts featured projects first and keeps authored order', () => {
    const ordered = orderProjects([
      { ...projects[3]!, id: 'a', featured: false },
      { ...projects[0]!, id: 'b', featured: true },
      { ...projects[3]!, id: 'c', featured: false },
      { ...projects[0]!, id: 'd', featured: true },
    ]);
    expect(ordered.map((p) => p.id)).toEqual(['b', 'd', 'a', 'c']);
  });
});
