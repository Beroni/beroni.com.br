export const site = {
  /** Nome completo: <title>, metadados, JSON-LD e rodapé. */
  name: 'Beroni Magalhães',
  /** Nome curto mostrado na interface (cabeçalho e títulos das páginas). */
  displayName: 'Beroni',
  /** Ano mostrado no © do rodapé. */
  copyrightYear: new Date().getFullYear(),
};

/**
 * Redes sociais do rodapé. Para remover uma, apague a linha.
 * Para esconder sem apagar, deixe `url` vazio.
 * `icon` precisa existir em src/components/SocialIcon.astro.
 */
export const socials: { label: string; icon: 'x' | 'linkedin' | 'github' | 'email'; url: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/beroni/' },
  { label: 'GitHub', icon: 'github', url: 'https://github.com/Beroni' },
  { label: 'X', icon: 'x', url: 'https://x.com/beronij' },
  { label: 'Email', icon: 'email', url: 'mailto:beronimagalhaes@gmail.com' },
];
