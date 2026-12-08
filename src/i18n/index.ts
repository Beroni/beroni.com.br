import { en } from './en';
import { ptBr } from './pt-br';

/** Idiomas do site. O primeiro é o padrão e fica sem prefixo na URL (/). */
export const locales = {
  en: { label: 'EN', name: 'English', htmlLang: 'en', prefix: '' },
  'pt-br': { label: 'PT-BR', name: 'Português (Brasil)', htmlLang: 'pt-BR', prefix: '/pt-br' },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'en';

const dictionaries = { en, 'pt-br': ptBr };

export function t(locale: Locale) {
  return dictionaries[locale];
}

/** Rotas do site, sem idioma. */
export type Route = '/' | '/about' | '/projects';

/** Monta a URL de uma rota no idioma pedido: ('/about', 'pt-br') -> '/pt-br/about'. */
export function localizePath(route: Route, locale: Locale): string {
  const prefix = locales[locale].prefix;
  if (route === '/') return prefix ? `${prefix}/` : '/';
  return `${prefix}${route}`;
}
