/**
 * Textos em inglês (idioma padrão, servido em /).
 * Mantenha as mesmas chaves em pt-br.ts.
 */
export const en = {
  meta: {
    ogImageAlt: 'Watercolor illustration of Beroni, Blockchain Developer at Klever. Rust, Go and C#. Fortaleza, Brazil.',
    description: 'Blockchain developer at Klever in Fortaleza, Brazil. Beroni builds smart contracts and SDKs in Rust, Go and C#.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    language: 'Language',
    socialLinks: 'Social links',
  },
  nav: { home: 'Home', about: 'About', projects: 'Projects' },

  home: {
    title: 'Home',
    metaTitle: 'Beroni | Blockchain Developer at Klever',
    avatarAlt: 'Watercolor illustration of Beroni',
    greeting: 'Hi, I’m',
    intro:
      'Blockchain Developer & AI Specialist from Fortaleza, Brazil. I build smart contracts, SDKs and user-facing products for Klever Blockchain. I also use AI to streamline my day-to-day work.',
    ctaProjects: 'View projects',
    ctaAbout: 'About me',
  },

  about: {
    metaTitle: 'Beroni | Blockchain Engineer and AI Specialist',
    metaDescription:
      'Meet Beroni, a blockchain engineer and AI specialist with 6 years of experience building decentralized apps and writing smart contracts in Rust and Solidity.',
    title: 'About',
    subtitle: 'From teaching calculus to building a blockchain.',
    whoTitle: 'Who I am',
    who: [
      'I’m a blockchain engineer and AI specialist with 6 years of experience working across multiple blockchain networks.',
      'I’ve worked with Bitcoin and built decentralized applications (dApps) for Ethereum, Solana, Tron and Klever Blockchain. I also write smart contracts in Rust and Solidity.',
      'At Klever, I led the teams that built the wallet’s browser extension. It lets users connect their wallet to dApps directly in their browser.',
    ],
    glanceTitle: 'At a glance',
    glance: [
      { label: 'Based in', value: 'Fortaleza, Ceará, Brazil' },
      { label: 'Experience', value: 'Software since 2018 | Web3 since 2020' },
      { label: 'Main stack', value: 'Rust, Go, C#, React and TypeScript' },
      { label: 'Languages', value: 'Portuguese (native) | English (professional)' },
    ],
    resumeLink: 'Résumé (PDF)',
    resumeUrl: '/beroni-magalhaes-resume.pdf',
    storyTitle: 'My story',
    story: [
      'I started studying Electrical Engineering at the University of Fortaleza (Unifor). In 2017, I switched to Computer Engineering at the same university. The following year, I joined the university as an intern working on the Internet of Things (IoT), automation and computer vision. In one project, I used YOLO and OpenCV to recognize license plates and automate entry to a parking lot.',
      'In 2019, I helped build the Hemoce app to connect blood donors in Ceará with the local blood center. At the Federal Institute of Ceará (IFCE), I created interactive experiments for kiosks at the Museu da Genealogia do Ceará.',
      'In 2020, I moved into financial services and helped implement payment features at FortBrasil.',
      'Later that year, I joined Klever as a blockchain engineer. I started by adding support for new currencies to the wallet and building dApps. In 2021, I became the technical lead for the Chrome extension. In 2022, I began working directly on the Klever Blockchain protocol.',
    ],
    openTitle: 'Open to',
    open: [],
    openCtaBefore: 'If it makes sense for what you’re building,',
    openCtaLink: 'get in touch',
  },

  projects: {
    metaTitle: 'Go Projects and Open Source Contributions | Beroni',
    metaDescription: 'Explore bazel, a local tool for AI code reviews on GitHub, and Beroni’s contributions to klever-go, the Go implementation of Klever Blockchain.',
    title: 'Projects',
    intro: 'I build tools in Go for reviewing pull requests with AI agents and contribute to the Klever Blockchain protocol.',
    personalTitle: 'Personal projects',
    personalIntro: 'Things I designed and built from scratch.',
    ossTitle: 'Open source contributions',
    ossIntro: 'Projects maintained by others that I’ve helped improve.',
    viewProject: 'View project',
    viewContributions: 'View contributions',
    galleryLabel: (name: string, n: number) => `${name}: ${n} images`,
    imagePosition: (i: number, n: number) => `Image ${i} of ${n}`,
    previousImage: 'Previous image',
    nextImage: 'Next image',
    prsMerged: (n: number) => `${n} pull request${n === 1 ? '' : 's'} merged`,
  },

  notFound: {
    title: 'Page not found',
    text: 'The page you’re looking for doesn’t exist or was moved.',
    back: 'Back to home',
  },
};

export type Dictionary = typeof en;
