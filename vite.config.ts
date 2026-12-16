import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Connect, Plugin } from 'vite';
import { defineConfig } from 'vite';

function mpaCleanUrls(rootDir: string): Plugin {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    const raw = req.url ?? '/';
    const [pathname, query] = raw.split('?');
    const suffix = query ? `?${query}` : '';
    const trimmed = pathname.replace(/\/+$/, '');

    if (trimmed && !trimmed.startsWith('/@') && !trimmed.startsWith('/src/') && !trimmed.startsWith('/node_modules/')) {
      const base = trimmed.endsWith('.html') ? trimmed.slice(0, -5) : trimmed;
      const dirIndex = resolve(rootDir, `.${base}/index.html`);
      const flatHtml = resolve(rootDir, `.${base}.html`);

      if (existsSync(dirIndex) && pathname !== `${base}/index.html`) {
        req.url = `${base}/index.html${suffix}`;
      } else if (!pathname.endsWith('.html') && existsSync(flatHtml)) {
        req.url = `${base}.html${suffix}`;
      }
    }
    next();
  };

  return {
    name: 'vasu-mpa-clean-urls',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [mpaCleanUrls(__dirname)],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        features: resolve(__dirname, 'features.html'),
        featuresReadNCut: resolve(__dirname, 'features/read-n-cut.html'),
        featuresPackage: resolve(__dirname, 'features/package.html'),
        featuresExport: resolve(__dirname, 'features/export.html'),
        humanVsAi: resolve(__dirname, 'human-vs-ai.html'),
        who: resolve(__dirname, 'who.html'),
        whoSoloCreators: resolve(__dirname, 'who/solo-creators.html'),
        whoSmallTeams: resolve(__dirname, 'who/small-teams.html'),
        whoPublications: resolve(__dirname, 'who/publications.html'),
        whyUs: resolve(__dirname, 'why-us.html'),
      },
    },
  },
});
