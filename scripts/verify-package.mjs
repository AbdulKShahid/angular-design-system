import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const workspace = new URL('../', import.meta.url);
const consumer = mkdtempSync(join(tmpdir(), 'ui-consumer-'));

try {
  const packed = JSON.parse(
    execFileSync('npm', ['pack', './dist/ui', '--pack-destination', consumer, '--json'], {
      cwd: workspace,
      encoding: 'utf8',
    }),
  )[0];
  const files = packed.files.map(({ path }) => path);
  for (const required of ['LICENSE', 'README.md', 'theme.css']) {
    if (!files.includes(required)) throw new Error(`The tarball is missing ${required}`);
  }

  for (const path of ['package.json', 'package-lock.json', 'projects/showcase']) {
    cpSync(new URL(path, workspace), join(consumer, path), { recursive: true });
  }
  const config = JSON.parse(readFileSync(new URL('angular.json', workspace), 'utf8'));
  delete config.projects.ui;
  config.projects.showcase.architect.build.options.styles = ['projects/showcase/src/styles.css'];
  writeFileSync(join(consumer, 'angular.json'), JSON.stringify(config));
  writeFileSync(
    join(consumer, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: { strict: true, target: 'ES2022', module: 'preserve' },
      angularCompilerOptions: { strictTemplates: true },
    }),
  );

  const readme = readFileSync(new URL('../projects/ui/README.md', import.meta.url), 'utf8');
  const fence = String.fromCharCode(96).repeat(3);
  const example = readme
    .split(fence + 'ts')[1]
    ?.split(fence)[0]
    ?.trim();
  if (!example) throw new Error('The package README is missing its Angular example.');
  const source = join(consumer, 'projects/showcase/src');
  writeFileSync(join(source, 'app/name-form.ts'), example + '\n');
  writeFileSync(
    join(source, 'main.ts'),
    [
      "import { bootstrapApplication } from '@angular/platform-browser';",
      "import { NameForm } from './app/name-form';",
      'bootstrapApplication(NameForm).catch(console.error);',
    ].join('\n'),
  );
  const index = join(source, 'index.html');
  writeFileSync(
    index,
    readFileSync(index, 'utf8').replace(
      '<app-root></app-root>',
      '<app-name-form data-theme="blue"></app-name-form>',
    ),
  );

  const stylesheet = join(consumer, 'projects/showcase/src/styles.css');
  writeFileSync(
    stylesheet,
    "@import '@abdulkshahid/ui/theme.css';\n\n" + readFileSync(stylesheet, 'utf8'),
  );
  execFileSync('npm', ['install', '--no-audit', '--no-fund', join(consumer, packed.filename)], {
    cwd: consumer,
    stdio: 'inherit',
  });
  execFileSync(process.execPath, ['node_modules/@angular/cli/bin/ng.js', 'build', 'showcase'], {
    cwd: consumer,
    stdio: 'inherit',
  });

  const browser = join(consumer, 'dist/showcase/browser');
  const css = readdirSync(browser)
    .filter((name) => name.endsWith('.css'))
    .map((name) => readFileSync(join(browser, name), 'utf8'))
    .join('\n');
  if (!css.includes('--ui-primary') || !css.includes('data-mode=dark')) {
    throw new Error('The consumer build is missing the Blue theme or Dark mode.');
  }
  console.log(`Verified ${packed.id} from its tarball in a separate Angular app.`);
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
