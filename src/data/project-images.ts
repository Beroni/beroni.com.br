/**
 * Imagens de projeto por convenção: src/assets/projects/<slug>.<formato>.
 * Erros de nome ou de alt derrubam o build de propósito.
 */
import type { ImageMetadata } from 'astro';
import { personalProjects, type PersonalProject } from './projects';

const files = import.meta.glob<ImageMetadata>('../assets/projects/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
});

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const images = new Map<string, ImageMetadata>();

for (const [path, image] of Object.entries(files)) {
  const file = path.replace('../', 'src/');
  const slug = path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'));
  const project = personalProjects.find((p) => slugify(p.name) === slug);

  if (!project) {
    const slugs = personalProjects.map((p) => slugify(p.name)).join(', ');
    throw new Error(`${file}: nenhum projeto tem o slug "${slug}". Slugs existentes: ${slugs}.`);
  }
  if (images.has(slug)) {
    throw new Error(`${file}: há mais de uma imagem para "${slug}". Deixe só uma.`);
  }
  if (!project.imageAlt?.en.trim() || !project.imageAlt?.['pt-br'].trim()) {
    throw new Error(
      `${file}: falta o texto alternativo. Preencha imageAlt (en e pt-br) do projeto "${project.name}" em src/data/projects.ts.`,
    );
  }
  images.set(slug, image);
}

export const projectImage = (project: PersonalProject) => images.get(slugify(project.name));
