// Trava de deploy: não publica texto provisório.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const FORBIDDEN = /lorem|TODO\(content\)/gi;
const TEXT_FILE = /\.(html|js|css|json|xml|txt|svg)$/;

const found = readdirSync('dist', { recursive: true })
  .filter((file) => TEXT_FILE.test(file))
  .flatMap((file) => {
    const content = readFileSync(join('dist', file), 'utf8');
    return [...content.matchAll(FORBIDDEN)].map(({ index }) => ({
      file: join('dist', file),
      snippet: content.slice(Math.max(0, index - 30), index + 50).replace(/\s+/g, ' '),
    }));
  });

if (found.length > 0) {
  console.error(`\nDeploy bloqueado: ${found.length} trecho(s) de texto provisório em dist/.\n`);
  for (const { file, snippet } of found) console.error(`  ${file}: …${snippet}…`);
  console.error('\nTroque o texto (veja os TODO(content) em src/i18n/) e rode de novo.\n');
  process.exit(1);
}
console.log('check-content: nenhum texto provisório em dist/.');
