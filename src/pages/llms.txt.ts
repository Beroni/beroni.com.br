import type { APIRoute } from 'astro';
import { site, socials } from '../config';
import { personalProjects, ossContributions } from '../data/projects';
import { locales, localizePath, t, type Locale } from '../i18n';

export const GET: APIRoute = ({ site: base }) => {
  const sections = (Object.keys(locales) as Locale[]).map(locale => {
    const text = t(locale);
    const pages = (['/', '/about/', '/projects/'] as const).map(route => {
      const page = route === '/' ? text.home : route === '/about/' ? text.about : text.projects;
      const url = new URL(localizePath(route, locale), base);
      return `- [${page.title}](${url}): ${'metaDescription' in page ? page.metaDescription : text.meta.description}`;
    });
    return [`## ${locales[locale].name}`, '', ...pages].join('\n');
  });
  const links = [
    ...personalProjects.map(p => `- [${p.name}](${p.url}): ${p.description.en}`),
    ...ossContributions.map(c => `- [${c.repo} contributions](${c.url}): ${c.description.en}`),
    ...socials.filter(s => s.url.startsWith('https://')).map(s => `- [${s.label}](${s.url})`),
  ];
  return new Response([`# ${site.name}`, `> ${t('en').meta.description}`, ...sections,
    '## Code and public profiles', links.join('\n') + '\n'].join('\n\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
