import { readFile } from 'node:fs/promises';

const files = ['public/index.html', 'public/preview.html', 'public/styles.css', 'public/pages.css', 'public/app.js'];
for (const file of files) {
  const contents = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  if (!contents.trim()) throw new Error(`${file} is empty`);
}

const app = await readFile(new URL('../public/app.js', import.meta.url), 'utf8');
const requiredRoutes = [
  ['/', "'/': homePage"],
  ['/properties', "'/properties': propertiesPage"],
  ['/services', "'/services': servicesPage"],
  ['/projects', "'/projects': projectsPage"],
  ['/journey', "'/journey': journeyPage"],
  ['/about', "'/about': aboutPage"],
  ['/blog', "'/blog': blogPage"],
  ['/blog/jeddah-property-value', "slug: 'jeddah-property-value'"],
  ['/faq', "'/faq': faqPage"],
  ['/contact', "'/contact': contactPage"],
  ['/privacy', "'/privacy': () => legalPage('privacy')"],
  ['/terms', "'/terms': () => legalPage('terms')"]
];
for (const [route, needle] of requiredRoutes) {
  if (!app.includes(needle)) throw new Error(`Missing route: ${route}`);
}
console.log(`Validated ${files.length} application assets and ${requiredRoutes.length} route definitions.`);
