// GitHub Pages SPA fallback: serve index.html for unknown paths (deep links)
import { copyFileSync } from 'node:fs';
copyFileSync('dist/index.html', 'dist/404.html');
