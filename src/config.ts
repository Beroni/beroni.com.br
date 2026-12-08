/**
 * ============================================================
 *  CONFIGURAÇÃO DO SITE: comece por aqui.
 *  Textos das páginas: src/i18n/en.ts e src/i18n/pt-br.ts
 *  Projetos:            src/data/projects.ts
 *  Cores e fontes:      src/styles/theme.css
 * ============================================================
 */

export const site = {
  /** Seu nome, usado no título da Home, no <title> e no rodapé. */
  name: 'Beroni Magalhães',
  /** Ano mostrado no © do rodapé. */
  copyrightYear: new Date().getFullYear(),
};

/**
 * Redes sociais do rodapé. Para remover uma, apague a linha.
 * Para esconder sem apagar, deixe `url` vazio.
 * `icon` precisa existir em src/components/SocialIcon.astro.
 */
export const socials: { label: string; icon: 'x' | 'linkedin' | 'github' | 'email'; url: string }[] = [
  // { label: 'Twitter / X', icon: 'x', url: 'https://x.com/your-user' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/beroni/' },
  { label: 'GitHub', icon: 'github', url: 'https://github.com/Beroni' },
  { label: 'Email', icon: 'email', url: 'mailto:beronimagalhaes@gmail.com' },
];
