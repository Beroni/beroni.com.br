import { site, socials } from './config';
import { personalProjects, ossContributions } from './data/projects';
import { locales, type Locale, type Route } from './i18n';

export function structuredData(url: URL, route: Route, locale: Locale, name: string, description: string) {
  const root = new URL('/', url).href;
  const person = { '@id': root + '#person' };
  const website = { '@id': root + '#website' };
  const projects = [
    ...personalProjects.map(p => ({
      '@type': 'SoftwareSourceCode', name: p.name, codeRepository: p.url,
      author: person, description: p.description[locale],
    })),
    ...ossContributions.map(c => ({
      '@type': 'SoftwareSourceCode', name: c.repo, codeRepository: 'https://github.com/' + c.repo,
      contributor: person, programmingLanguage: c.language, description: c.description[locale],
    })),
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...website, '@type': 'WebSite', name: site.name, url: root, author: person,
        inLanguage: Object.values(locales).map(l => l.htmlLang) },
      {
        ...person, '@type': 'Person', name: site.name, url: root,
        jobTitle: locale === 'en' ? 'Blockchain Developer' : 'Desenvolvedor blockchain',
        worksFor: { '@type': 'Organization', name: 'Klever' },
        address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade de Fortaleza (UNIFOR)' },
        knowsAbout: ['Blockchain', 'Smart contracts', 'Rust', 'Go', 'C#', 'React', 'TypeScript'],
        sameAs: socials.map(s => s.url).filter(url => url.startsWith('https://')),
      },
      {
        '@id': url.href + '#page', '@type': route === '/projects/' ? 'CollectionPage' : 'ProfilePage',
        url: url.href, name, description, inLanguage: locales[locale].htmlLang,
        isPartOf: website, author: person,
        mainEntity: route === '/projects/' ? {
          '@type': 'ItemList',
          itemListElement: projects.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
        } : person,
      },
    ],
  };
}
