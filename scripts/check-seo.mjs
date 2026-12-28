import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync('dist/' + path, 'utf8');
const base = 'https://beroni.com.br';
const sitemap = read('sitemap-0.xml');
const guide = read('llms.txt');
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const titles = new Set();
const descriptions = new Set();

assert.ok(read('robots.txt').includes('Sitemap: ' + base + '/sitemap-index.xml'));
assert.ok(read('sitemap-index.xml').includes(base + '/sitemap-0.xml'));
for (const route of ['/', '/about/', '/projects/']) {
  const en = base + route;
  const pt = base + '/pt-br' + route;
  for (const [lang, url] of [['en', en], ['pt-BR', pt]]) {
    const html = read(new URL(url).pathname.slice(1) + 'index.html');
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
    assert.ok(guide.includes(`](${url})`), url);
    assert.ok(html.includes(`<html lang="${lang}"`), url);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
    assert.doesNotMatch(html, /noindex/);
    assert.equal(html.match(/<h1\b/g)?.length, 1, url);
    for (const [code, href] of [['en', en], ['pt-BR', pt], ['x-default', en]]) {
      assert.ok(html.includes(`hreflang="${code}" href="${href}"`), url);
    }
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(json, url);
    const graph = JSON.parse(json[1])['@graph'];
    const page = graph.find(node => node['@id'] === url + '#page');
    assert.equal(page.inLanguage, lang);
    assert.equal(page.url, url);
    assert.ok(html.includes(`<title>${escapeHtml(page.name)}</title>`), url);
    assert.ok(html.includes(`name="description" content="${escapeHtml(page.description).replaceAll('"', '&quot;')}"`), url);
    titles.add(page.name);
    descriptions.add(page.description);
    const person = graph.find(node => node['@type'] === 'Person');
    if (route === '/projects/') {
      assert.ok(page.mainEntity.itemListElement.length > 0);
    } else {
      assert.equal(page.mainEntity['@id'], person['@id']);
    }
  }
}
assert.equal(titles.size, 6);
assert.equal(descriptions.size, 6);
for (const prefix of ['', 'pt-br/']) {
  const error = read(prefix + '404.html');
  assert.match(error, /name="robots" content="noindex"/);
  assert.doesNotMatch(error, /rel="canonical"|aria-current="page"/);
  assert.ok(error.includes(`href="/${prefix}projects/"`));
}
assert.doesNotMatch(sitemap, /\/404/);
console.log('SEO verificado nas seis páginas e na resposta 404.');
