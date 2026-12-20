/**
 * Stamp a release version into package.json and package-lock.json, called by semantic-release (see .releaserc.json).
 * Text replace on the version lines instead of JSON.stringify / `npm version`, so nothing else in either file changes.
 * The v2 lockfile (npm 8, Node 16) holds the root version twice: at the top and under packages[""].
 * Usage: node scripts/set-version.js <semver>
 */
const fs = require('fs');
const path = require('path');

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(version || '')) {
  console.error(`Usage: node scripts/set-version.js <semver>, got "${version}"`);
  process.exit(1);
}

const rootVersion = /^(\s*"version":\s*)"[^"]*"/m;
const rootPackageVersion = /^(\s*"":\s*\{\s*"name":\s*"[^"]*",\s*"version":\s*)"[^"]*"/m;

['package.json', 'package-lock.json'].forEach((file) => {
  const target = path.join(__dirname, '..', file);
  let next = fs.readFileSync(target, 'utf8').replace(rootVersion, `$1"${version}"`);
  if (file === 'package-lock.json') {
    next = next.replace(rootPackageVersion, `$1"${version}"`);
  }
  const json = JSON.parse(next);
  if (json.version !== version || (json.packages && json.packages[''].version !== version)) {
    console.error(`Could not set version in ${file}`);
    process.exit(1);
  }
  fs.writeFileSync(target, next);
  console.log(`${file} -> ${version}`);
});
