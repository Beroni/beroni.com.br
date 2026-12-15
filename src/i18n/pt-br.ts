import type { Dictionary } from './en';

/**
 * Textos em português (servidos em /pt-br/).
 * As chaves precisam ser as mesmas de en.ts: o TypeScript avisa se faltar alguma.
 */
export const ptBr: Dictionary = {
  meta: {
    ogImageAlt: 'Ilustração em aquarela de Beroni Magalhães, Blockchain Developer na Klever. Rust, Go e C#. Fortaleza, Brasil.',
    description: 'Blockchain Developer e Senior Software Engineer em Fortaleza, trabalhando com Rust, Go, React e TypeScript.',
  },
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    mainNav: 'Principal',
    language: 'Idioma',
    socialLinks: 'Redes sociais',
  },
  nav: { home: 'Início', about: 'Sobre', projects: 'Projetos' },

  home: {
    title: 'Início',
    metaTitle: 'Beroni Magalhães | Blockchain Developer na Klever',
    avatarAlt: 'Ilustração em aquarela de Beroni Magalhães',
    greeting: 'Olá, eu sou',
    intro:
      'Blockchain Developer e Senior Software Engineer em Fortaleza. Trabalho na Klever Blockchain, construindo smart contracts, SDKs e produtos que conectam a infraestrutura blockchain a usuários reais.',
    ctaProjects: 'Ver projetos',
    ctaAbout: 'Sobre mim',
  },

  about: {
    metaDescription:
      'A trajetória de Beroni Magalhães, da UNIFOR a Líder Técnico e Blockchain Developer na Klever: stack, experiência e história.',
    title: 'Sobre',
    subtitle: 'Minha trajetória, o que eu uso no dia a dia e para onde quero ir.',
    whoTitle: 'Quem sou eu',
    who: [
      'Sou desenvolvedor blockchain e full stack em Fortaleza, com mais de 5 anos de experiência em Web3 e em produtos em produção. Hoje trabalho na Klever como Blockchain Developer, ajudando a evoluir a Klever Blockchain: smart contracts, KApps, indexação e visualização de dados on-chain, SDKs em Rust, Go e C# e projetos Web3 para parceiros.',
      'Também já liderei um time como Líder Técnico, tomando decisões de arquitetura, e tenho uma base forte em full stack, com Go, Rust, React e TypeScript. Gosto de desafios técnicos, sistemas distribuídos e soluções que conectam infraestrutura blockchain a produtos reais.',
    ],
    glanceTitle: 'Panorama rápido',
    glance: [
      { label: 'Base', value: 'Fortaleza, Ceará, Brasil' },
      { label: 'Hoje', value: 'Blockchain Developer na Klever' },
      { label: 'Experiência', value: 'Software desde 2018 / Web3 desde 2020' },
      { label: 'Stack principal', value: 'Rust, Go, C#, React e TypeScript' },
      { label: 'Formação', value: 'Engenharia de Computação, Universidade de Fortaleza (UNIFOR)' },
      { label: 'Idiomas', value: 'Português (nativo) / Inglês (profissional)' },
    ],
    resumeLink: 'Currículo (PDF)',
    resumeUrl: '/beroni-magalhaes-curriculo.pdf',
    storyTitle: 'Minha história',
    story: [
      'Comecei Engenharia de Computação na Universidade de Fortaleza (UNIFOR) em 2017. Um ano depois entrei como estagiário de engenharia de software na própria universidade, construindo sistemas internos de ponta a ponta: um estacionamento automatizado que usa visão computacional (YOLO e OpenCV) para reconhecer placas e uma aplicação web para gerenciar os equipamentos do laboratório. Em 2019 também desenvolvi um app Android que conecta doadores de sangue do Ceará ao Hemoce e experimentos interativos para totens de um museu no IFCE.',
      'Entre 2019 e 2020 trabalhei como desenvolvedor full stack na Hubtec e como engenheiro de software na FortBrasil, com Node.js, Django, React e React Native.',
      'Em 2020 entrei na Klever como Senior Software Engineer, trabalhando numa carteira descentralizada e em dApps nas redes Ethereum, Tron e KleverChain. Em 2021 virei Líder Técnico e conduzi o time da extensão da carteira para navegador, e desde 2022 sou Blockchain Developer no time da Klever Blockchain.',
    ],
    openTitle: 'Aberto para',
    open: [],
    openCtaBefore: 'Se fizer sentido para o que você está construindo,',
    openCtaLink: 'fale comigo',
  },

  projects: {
    metaDescription:
      'bazel e contribuições open source no klever-go, por Beroni Magalhães.',
    title: 'Projetos',
    intro: 'Coisas que construí por conta própria e projetos open source em que contribuo.',
    personalTitle: 'Projetos pessoais',
    personalIntro: 'Coisas que eu idealizei e construí do zero.',
    ossTitle: 'Contribuições open source',
    ossIntro: 'Projetos mantidos por outras pessoas que eu ajudei a melhorar.',
    viewProject: 'Ver projeto',
    viewContributions: 'Ver contribuições',
    galleryLabel: (name: string, n: number) => `${name}: ${n} imagens`,
    imagePosition: (i: number, n: number) => `Imagem ${i} de ${n}`,
    previousImage: 'Imagem anterior',
    nextImage: 'Próxima imagem',
    prsMerged: (n: number) => `${n} pull request${n === 1 ? '' : 's'} aceito${n === 1 ? '' : 's'}`,
  },

  notFound: {
    title: 'Página não encontrada',
    text: 'A página que você procura não existe ou mudou de endereço.',
    back: 'Voltar para o início',
  },
};
