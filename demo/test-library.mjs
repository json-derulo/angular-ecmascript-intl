import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const library = new URL('../libs/angular-ecmascript-intl/', import.meta.url);
const dist = fileURLToPath(new URL('./dist/', import.meta.url));
mkdirSync(dist, { recursive: true });

// Run the shared suite from the demo so imports resolve to its Angular version.
const workspace = mkdtempSync(join(dist, 'library-tests-'));
try {
  for (const entry of [
    'src',
    'angular.json',
    'ng-package.json',
    'tsconfig.json',
    'tsconfig.lib.json',
    'tsconfig.spec.json',
  ]) {
    cpSync(new URL(entry, library), join(workspace, entry), {
      recursive: true,
    });
  }

  const cli = new URL('./node_modules/@angular/cli/bin/ng.js', import.meta.url);
  const result = spawnSync(
    process.execPath,
    [fileURLToPath(cli), 'test', ...process.argv.slice(2)],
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
