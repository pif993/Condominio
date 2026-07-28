const { execFileSync } = require('node:child_process');

if (process.platform !== 'darwin') process.exit(0);

const version = execFileSync('sw_vers', ['-productVersion'], { encoding: 'utf8' }).trim();
const major = Number(version.split('.')[0]);

if (!Number.isFinite(major) || major < 11) {
  console.error(`\nCondominio AI richiede macOS 11 Big Sur o successivo (rilevato ${version}).`);
  console.error('Le versioni precedenti non possono usare una versione Electron ancora supportata e sicura.\n');
  process.exit(1);
}
