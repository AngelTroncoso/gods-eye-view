import { spawnSync } from 'node:child_process';
import { npmProcessSpec } from './setup-doctor.mjs';

const npm = npmProcessSpec();
const result = spawnSync(npm.command, ['ci'], {
  stdio: 'inherit',
  shell: npm.shell,
  env: {
    ...process.env,
    PUPPETEER_SKIP_DOWNLOAD: '1',
  },
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
