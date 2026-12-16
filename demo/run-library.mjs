import { spawnSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [command, ...args] = process.argv.slice(2);
const repository = new URL('../', import.meta.url);
const library = new URL('libs/angular-ecmascript-intl/', repository);
const dist = fileURLToPath(new URL('./dist/', import.meta.url));
mkdirSync(dist, { recursive: true });

// Resolve Angular from the demo while building and testing the library sources.
const workspace = mkdtempSync(join(dist, 'library-workspace-'));
try {
  for (const entry of [
    'src',
    'tsconfig.json',
    'tsconfig.lib.json',
    'tsconfig.lib.prod.json',
    'tsconfig.spec.json',
  ]) {
    cpSync(new URL(entry, library), join(workspace, entry), {
      recursive: true,
    });
  }

  const config = JSON.parse(
    readFileSync(new URL('angular.json', library), 'utf8'),
  );
  const { build } = config.projects['angular-ecmascript-intl'].architect;
  build.builder = '@angular/build:library';
  build.options = {
    outputPath: fileURLToPath(
      new URL('dist/angular-ecmascript-intl-angular22/', repository),
    ),
  };
  writeFileSync(join(workspace, 'angular.json'), JSON.stringify(config));

  const manifest = JSON.parse(
    readFileSync(new URL('package.json', library), 'utf8'),
  );
  // Publish the Angular 21 build so Angular 21 consumers can link the package.
  manifest.private = true;
  manifest.exports = { '.': './src/public-api.ts' };
  writeFileSync(join(workspace, 'package.json'), JSON.stringify(manifest));
  for (const asset of ['README.md', 'LICENSE']) {
    cpSync(new URL(asset, repository), join(workspace, asset));
  }

  const cli = new URL('./node_modules/@angular/cli/bin/ng.js', import.meta.url);
  const result = spawnSync(
    process.execPath,
    [fileURLToPath(cli), command, ...args],
    {
      cwd: workspace,
      stdio: 'inherit',
    },
  );
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(workspace, { recursive: true, force: true });
}
