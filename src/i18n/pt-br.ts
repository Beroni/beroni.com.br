import type { Dictionary } from './en';

/**
 * Textos em português (servidos em /pt-br/).
 * As chaves precisam ser as mesmas de en.ts: o TypeScript avisa se faltar alguma.
 */
export const ptBr: Dictionary = {
  meta: {
    ogImageAlt: 'Ilustração em aquarela de Beroni, Blockchain Developer na Klever. Rust, Go e C#. Fortaleza, Brasil.',
    description: 'Beroni é desenvolvedor blockchain na Klever, em Fortaleza. Trabalha com contratos inteligentes e SDKs em Rust, Go e C#.',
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
    metaTitle: 'Beroni | Desenvolvedor Blockchain na Klever',
    avatarAlt: 'Ilustração em aquarela de Beroni',
    greeting: 'Olá, eu sou',
    intro:
      'Sou desenvolvedor blockchain e especialista em IA em Fortaleza, Ceará. Desenvolvo contratos inteligentes, SDKs e produtos para quem usa a Klever Blockchain. Também uso IA para otimizar meu trabalho no dia a dia.',
    ctaProjects: 'Ver projetos',
    ctaAbout: 'Sobre mim',
  },

  about: {
    metaTitle: 'Beroni | Engenheiro de blockchain e especialista em IA',
    metaDescription:
      'Conheça os projetos de Beroni em blockchain e inteligência artificial, dos contratos inteligentes em Rust e Solidity aos agentes de IA para revisão de código.',
    title: 'Sobre',
    subtitle: 'Do ensino de cálculo à construção de uma blockchain.',
    whoTitle: 'Quem sou eu',
    who: [
      'Sou engenheiro de blockchain e especialista em inteligência artificial. Tenho 6 anos de experiência no desenvolvimento de soluções para diferentes redes.',
      'Trabalhei com Bitcoin e desenvolvi aplicativos descentralizados (dApps) para Ethereum, Solana, Tron e Klever Blockchain. Também desenvolvo contratos inteligentes em Rust e Solidity.',
      'Na Klever, liderei as equipes responsáveis pela extensão da carteira para navegadores. Com a extensão, os usuários podem conectar a carteira a dApps diretamente no navegador.',
    ],
    glanceTitle: 'Panorama rápido',
    glance: [
      { label: 'Base', value: 'Fortaleza, Ceará, Brasil' },
      { label: 'Experiência', value: 'Software desde 2018 | Web3 desde 2020' },
      { label: 'Stack principal', value: 'Rust, Go, C#, React e TypeScript' },
      { label: 'Idiomas', value: 'Português (nativo) | Inglês (profissional)' },
    ],
    resumeLink: 'Currículo (PDF)',
    resumeUrl: '/beroni-magalhaes-curriculo.pdf',
    storyTitle: 'Minha história',
    story: [
      'Comecei a cursar Engenharia Elétrica na Universidade de Fortaleza (Unifor). Em 2017, mudei para Engenharia de Computação na mesma universidade. No ano seguinte, fiz estágio na Unifor e trabalhei com internet das coisas (IoT), automação e visão computacional. Em um dos projetos, usei YOLO e OpenCV para reconhecer placas de veículos e automatizar o acesso ao estacionamento.',
      'Em 2019, ajudei a desenvolver o aplicativo do Hemoce para doadores de sangue do Ceará. No Instituto Federal do Ceará (IFCE), criei experimentos interativos para os totens do Museu da Genealogia do Ceará.',
      'Em 2020, entrei no setor financeiro e ajudei a implementar funcionalidades de pagamento na FortBrasil.',
      'Ainda em 2020, entrei na Klever como engenheiro de blockchain. Comecei integrando novas moedas à carteira e desenvolvendo dApps. Em 2021, assumi a liderança técnica da extensão para Chrome e, em 2022, passei a trabalhar diretamente no protocolo da Klever Blockchain.',
    ],
    openTitle: 'Aberto para',
    open: [],
    openCtaBefore: 'Se fizer sentido para o que você está construindo,',
    openCtaLink: 'fale comigo',
  },

  projects: {
    metaTitle: 'Projetos em Go e contribuições open source | Beroni',
    metaDescription: 'Conheça o bazel, ferramenta local de revisão de código com IA no GitHub, e as contribuições de Beroni ao klever-go, protocolo da Klever Blockchain em Go.',
    title: 'Projetos',
    intro: 'Desenvolvo ferramentas em Go para revisar pull requests com agentes de IA e contribuo para o protocolo da Klever Blockchain.',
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
