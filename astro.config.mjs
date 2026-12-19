import { defineConfig } from 'astro/config';

/**
 * Works out the address the site is published at. You should not need to edit this.
 *
 *  1. On GitHub, the deploy workflow passes in the real address (this also
 *     covers a custom domain set under Settings > Pages).
 *  2. Otherwise it is derived from the repository name:
 *       KennethSee/KennethSee.github.io -> https://kennethsee.github.io/
 *       KennethSee/website              -> https://kennethsee.github.io/website/
 *  3. On your own computer it falls back to the root, which is what
 *     `npm run dev` and `npm run preview` expect.
 */
function resolveAddress() {
  const origin = process.env.SITE_ORIGIN?.trim();
  if (origin) {
    return { site: origin, base: process.env.SITE_BASE?.trim() || '/' };
  }

  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
  if (owner && repo) {
    const host = `${owner.toLowerCase()}.github.io`;
    return {
      site: `https://${host}`,
      base: repo.toLowerCase() === host ? '/' : `/${repo}`,
    };
  }

  return { site: 'https://kennethsee.github.io', base: '/' };
}

const { site, base } = resolveAddress();
const at = (path) => `${base.replace(/\/$/, '')}${path}`;

export default defineConfig({
  site,
  base,
  build: {
    // One page, one request: the stylesheet is small enough to ship inside the HTML.
    inlineStylesheets: 'always',
  },
  // Tabs from an earlier version of the site, sent to where their content is now.
  redirects: {
    '/work': at('/projects/'),
    '/publications': at('/projects/'),
    '/engage': at('/'),
    '/experience': at('/bio/'),
  },
});
