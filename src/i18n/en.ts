/**
 * Textos em inglês (idioma padrão, servido em /).
 * Mantenha as mesmas chaves em pt-br.ts.
 */
export const en = {
  meta: {
    ogImageAlt: 'Watercolor illustration of Beroni Magalhães, Blockchain Developer at Klever. Rust, Go and C#. Fortaleza, Brazil.',
    description: 'Blockchain Developer & Senior Software Engineer from Fortaleza, Brazil, working with Rust, Go, React and TypeScript.',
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
    metaTitle: 'Beroni Magalhães | Blockchain Developer',
    avatarAlt: 'Watercolor illustration of Beroni Magalhães',
    greeting: 'Hi, I’m',
    intro:
      'Blockchain Developer & Senior Software Engineer from Fortaleza, Brazil. I work on the Klever Blockchain, building smart contracts, SDKs and the products that connect blockchain infrastructure to real users.',
    ctaProjects: 'View projects',
    ctaAbout: 'About me',
  },

  about: {
    metaDescription:
      'Beroni Magalhães’s path from UNIFOR to Tech Lead and Blockchain Developer at Klever: stack, experience and story.',
    title: 'About',
    subtitle: 'My journey, the tools I use every day and where I want to go next.',
    whoTitle: 'Who I am',
    who: [
      'I’m a blockchain and full-stack developer from Fortaleza, Brazil, with more than 5 years of experience in Web3 and in shipping products to production. Today I work at Klever as a Blockchain Developer, helping evolve the Klever Blockchain: smart contracts, KApps, on-chain data indexing and visualization, SDKs in Rust, Go and C#, and Web3 projects for partners.',
      'I’ve also led a team as Tech Lead, making architecture decisions, and I have a strong full-stack background with Go, Rust, React and TypeScript. I enjoy hard technical problems, distributed systems and solutions that connect blockchain infrastructure to real products.',
    ],
    glanceTitle: 'At a glance',
    glance: [
      { label: 'Based in', value: 'Fortaleza, Ceará, Brazil' },
      { label: 'Currently', value: 'Blockchain Developer at Klever' },
      { label: 'Experience', value: 'Software since 2018 / Web3 since 2020' },
      { label: 'Main stack', value: 'Rust, Go, C#, React and TypeScript' },
      { label: 'Education', value: 'Computer Engineering, University of Fortaleza (UNIFOR)' },
      { label: 'Languages', value: 'Portuguese (native) / English (professional)' },
    ],
    resumeLink: 'Résumé (PDF)',
    resumeUrl: '/beroni-magalhaes-resume.pdf',
    storyTitle: 'My story',
    story: [
      'I started studying Computer Engineering at the University of Fortaleza (UNIFOR) in 2017. A year later I joined the university as a software engineering intern, building internal systems end to end: an automated parking system that uses computer vision (YOLO and OpenCV) to recognize license plates, and a web app to manage the lab’s equipment. In 2019 I also built an Android app that connects blood donors in Ceará to Hemoce, and interactive kiosks for a museum at IFCE.',
      'Between 2019 and 2020 I worked as a full-stack developer at Hubtec and as a software engineer at FortBrasil, with Node.js, Django, React and React Native.',
      'In 2020 I joined Klever as a Senior Software Engineer, working on a decentralized wallet and dApps on Ethereum, Tron and KleverChain. In 2021 I became Tech Lead and led the team behind the wallet’s browser extension, and since 2022 I’ve been a Blockchain Developer on the Klever Blockchain team.',
    ],
    openTitle: 'Open to',
    open: [],
    openCtaBefore: 'If it makes sense for what you’re building,',
    openCtaLink: 'get in touch',
  },

  projects: {
    metaDescription:
      'bazel and open source work on klever-go by Beroni Magalhães.',
    title: 'Projects',
    intro: 'Things I’ve built on my own and open source projects I contribute to.',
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
