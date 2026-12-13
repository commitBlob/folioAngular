/**
 * Stamp a release version into package.json and package-lock.json, called by semantic-release (see .releaserc.json).
 * Text replace on the root "version" line instead of JSON.stringify / `npm version`: the lockfile is v1 (npm 6, Node 10)
 * and a newer npm would rewrite it wholesale.
 * Usage: node scripts/set-version.js <semver>
 */
const fs = require('fs');
const path = require('path');

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version || '')) {
  console.error(`Usage: node scripts/set-version.js <semver>, got "${version}"`);
  process.exit(1);
}

['package.json', 'package-lock.json'].forEach((file) => {
  const target = path.join(__dirname, '..', file);
  const text = fs.readFileSync(target, 'utf8');
  const next = text.replace(/^(\s*"version":\s*)"[^"]*"/m, `$1"${version}"`);
  if (next === text && JSON.parse(text).version !== version) {
    console.error(`Could not set version in ${file}`);
    process.exit(1);
  }
  fs.writeFileSync(target, next);
  console.log(`${file} -> ${version}`);
});
