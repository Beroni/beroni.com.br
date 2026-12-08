/**
 * ============================================================
 *  PROJETOS: adicione, remova ou reordene os itens abaixo.
 *  Imagens: coloque o arquivo em public/projects/ e aponte `image`
 *  para '/projects/nome-do-arquivo.png'.
 *  Acessibilidade: `imageAlt` descreve o que aparece na imagem.
 * ============================================================
 */

type Localized = { en: string; 'pt-br': string };

export type PersonalProject = {
  name: string;
  description: Localized;
  image?: string;
  imageAlt?: Localized;
  tags: string[];
  url: string;
};

export type OssContribution = {
  /** Formato "dono/repositório". */
  repo: string;
  description: Localized;
  mergedPrs: number;
  language: string;
  /** Link para os seus PRs, ex.: https://github.com/dono/repo/pulls?q=author:seu-usuario */
  url: string;
};

export const personalProjects: PersonalProject[] = [
  {
    name: 'bazel',
    description: {
      en: 'Your team’s open pull requests in one place, reviewed by the AI agents you choose. A small web app that runs on your own machine.',
      'pt-br': 'Os pull requests abertos do seu time num só lugar, revisados pelos agentes de IA que você escolher. Um app web pequeno que roda na sua máquina.',
    },
    tags: ['Go', 'GitHub CLI', 'AI agents'],
    url: 'https://github.com/Beroni/bazel',
  },
];

export const ossContributions: OssContribution[] = [
  {
    repo: 'klever-io/klever-go',
    description: {
      en: 'Official Go implementation of the Klever blockchain protocol. I work on protocol features, KApps and smart contract support for the node.',
      'pt-br': 'Implementação oficial em Go do protocolo da Klever Blockchain. Trabalho em novas features do protocolo, KApps e suporte a smart contracts no node.',
    },
    mergedPrs: 20,
    language: 'Go',
    url: 'https://github.com/klever-io/klever-go/pulls?q=is%3Apr+author%3ABeroni+is%3Amerged',
  },
];
