import { buildSync } from 'esbuild';
import fs from 'fs';
import path from 'path';

const res = buildSync({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'empty' },
  write: false
});

const js = res.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
const css = fs.readFileSync('src/styles.css', 'utf8');

const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PR1 Exam Workbench — Java 12 Chương (60/40)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Newsreader:opsz,wght@6..72,600;6..72,700&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body>
  <div id="root"></div>
  <script>${js}</script>
</body>
</html>`;

const outPath = path.resolve('..', 'PR1-OnThi-60-40.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('BUILT_SINGLEFILE:', outPath, 'KB=', (fs.statSync(outPath).size / 1024).toFixed(1));
