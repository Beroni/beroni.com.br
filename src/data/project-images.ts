/**
 * Imagens de projeto por convenção:
 *   src/assets/projects/<slug>.<formato>       uma imagem
 *   src/assets/projects/<slug>/<nome>.<formato> várias, na ordem dos nomes
 * Erros de nome ou de alt derrubam o build de propósito.
 */
import type { ImageMetadata } from 'astro';
import { personalProjects, type PersonalProject } from './projects';
import type { Locale } from '../i18n';

const files = import.meta.glob<ImageMetadata>('../assets/projects/**/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
});

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const slugs = personalProjects.map((p) => slugify(p.name));

type Found = { single: ImageMetadata[]; folder: ImageMetadata[] };
const found = new Map<string, Found>();

const paths = Object.keys(files).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

for (const path of paths) {
  const file = path.replace('../', 'src/');
  const parts = path.replace('../assets/projects/', '').split('/');
  if (parts.length > 2) throw new Error(`${file}: use no máximo uma pasta, com o slug do projeto.`);

  const slug = parts.length === 2 ? parts[0] : parts[0].slice(0, parts[0].lastIndexOf('.'));
  if (!slugs.includes(slug)) {
    throw new Error(`${file}: nenhum projeto tem o slug "${slug}". Slugs existentes: ${slugs.join(', ')}.`);
  }

  const entry = found.get(slug) ?? { single: [], folder: [] };
  entry[parts.length === 2 ? 'folder' : 'single'].push(files[path]);
  found.set(slug, entry);
}

const images = new Map<string, { image: ImageMetadata; alt: Record<Locale, string> }[]>();

for (const [slug, { single, folder }] of found) {
  const where = `src/assets/projects/${slug}`;
  if (single.length && folder.length) {
    throw new Error(`${where}: há um arquivo e uma pasta com o mesmo slug. Deixe só um dos dois.`);
  }
  if (single.length > 1) {
    throw new Error(`${where}.*: há mais de um arquivo. Para várias imagens, use a pasta ${where}/.`);
  }

  const project = personalProjects.find((p) => slugify(p.name) === slug)!;
  const alts = [project.imageAlt ?? []].flat();
  const list = single.length ? single : folder;

  if (alts.length !== list.length) {
    throw new Error(
      `${where}: ${list.length} imagem(ns) e ${alts.length} texto(s) alternativo(s). Em src/data/projects.ts, o imageAlt do projeto "${project.name}" precisa de um item por imagem.`,
    );
  }
  alts.forEach((alt, i) => {
    if (!alt.en?.trim() || !alt['pt-br']?.trim()) {
      throw new Error(`${where}: o imageAlt nº ${i + 1} do projeto "${project.name}" precisa de en e pt-br.`);
    }
  });
  images.set(slug, list.map((image, i) => ({ image, alt: alts[i] })));
}

export const projectImages = (project: PersonalProject) => images.get(slugify(project.name)) ?? [];
