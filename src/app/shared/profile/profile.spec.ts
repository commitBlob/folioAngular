import { existsSync } from 'fs';
import { join } from 'path';

import { profile } from './profile';

// siteUrl and ogImage feed the og:/twitter: tags that link previews read. Crawlers need absolute
// URLs, and both must point at the GitHub Pages deployment that build:gh-pages produces.
describe('profile', () => {
  const ghPagesScript: string = require('../../../../package.json').scripts['build:gh-pages'];
  const baseHref = /--base-href (\S+)/.exec(ghPagesScript)[1];

  it('siteUrl is the absolute https URL of the deployed site', () => {
    expect(profile.siteUrl).toMatch(/^https:\/\/[^/]+\/.*\/$/);
    expect(profile.siteUrl.endsWith(baseHref)).toBe(true);
  });

  it('ogImage is an absolute URL on the deployed site', () => {
    expect(profile.ogImage.startsWith(profile.siteUrl)).toBe(true);
    expect(profile.ogImage.length).toBeGreaterThan(profile.siteUrl.length);
  });

  it('ogImage points at an image the build ships', () => {
    const relativePath = profile.ogImage.slice(profile.siteUrl.length);
    expect(relativePath).toMatch(/\.(png|jpe?g)$/);
    expect(existsSync(join(__dirname, '..', '..', '..', relativePath))).toBe(true);
  });
});
