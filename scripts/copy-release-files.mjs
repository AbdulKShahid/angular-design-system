import { copyFileSync } from 'node:fs';

for (const name of ['LICENSE', 'CHANGELOG.md']) {
  copyFileSync(new URL('../' + name, import.meta.url), new URL('../dist/ui/' + name, import.meta.url));
}
