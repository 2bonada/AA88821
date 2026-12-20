import { readFile, writeFile } from 'node:fs/promises';

const publicDir = new URL('../public/', import.meta.url);
const [html, styles, pages, app, heroImage] = await Promise.all([
  readFile(new URL('index.html', publicDir), 'utf8'),
  readFile(new URL('styles.css', publicDir), 'utf8'),
  readFile(new URL('pages.css', publicDir), 'utf8'),
  readFile(new URL('app.js', publicDir), 'utf8'),
  readFile(new URL('assets/jeddah-hero.webp', publicDir))
]);

const previewStyles = styles.replace(
  "./assets/jeddah-hero.webp",
  `data:image/webp;base64,${heroImage.toString('base64')}`
);

const preview = html
  .replace('    <link rel="stylesheet" href="./styles.css" />\n', '')
  .replace('    <link rel="stylesheet" href="./pages.css" />', `    <style>\n${previewStyles}\n${pages}\n    </style>`)
  .replace('    <script defer src="./app.js"></script>', `    <script>\n${app.replaceAll('</script>', '<\\/script>')}\n    </script>`);

await writeFile(new URL('preview.html', publicDir), preview);
console.log('Built public/preview.html as a self-contained site preview.');
