// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';

// Set by the publish workflow: empty on a custom domain, "/melissa-ginsburg"
// on the github.io address.
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// Old single-page-app addresses, so existing links keep working.
const oldPaths = {
  '/doll-apollo': '/books/doll-apollo',
  '/dear-weather-ghost': '/books/dear-weather-ghost',
  '/the-house-uptown': '/books/the-house-uptown',
  '/sunset-city': '/books/sunset-city',
  '/apollo': '/books/apollo',
  '/arbor': '/books/arbor',
  '/double-blind': '/books/double-blind',
  '/events': '/news',
};

// In Markdown text, marks an italic title that ends in f and is followed by a
// space, so the f doesn't run into the next word; see .f-end in global.css.
const italicF = {
  name: 'italic-f',
  element: {
    filter: ['em'],
    visit(node, ctx) {
      const next = ctx.parent(node)?.children[(ctx.indexOf(node) ?? 0) + 1];
      if (ctx.textContent(node).endsWith('f') && next?.type === 'text' && /^\s/.test(next.value)) {
        ctx.setProperty(node, 'className', ['f-end']);
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.melissaginsburg.net',
  base: base || '/',
  integrations: [sitemap()],
  markdown: { processor: satteri({ hastPlugins: [italicF] }) },
  // Astro doesn't add the base to redirect targets, so add it here.
  redirects: Object.fromEntries(
    Object.entries(oldPaths).map(([from, to]) => [from, `${base}${to}`]),
  ),
});
