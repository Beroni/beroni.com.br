export const site = {
  /** Usado no título da Home, no <title> e no rodapé. */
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
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/beroni/' },
  { label: 'GitHub', icon: 'github', url: 'https://github.com/Beroni' },
  { label: 'Email', icon: 'email', url: 'mailto:beronimagalhaes@gmail.com' },
];
