import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';

const ASSETS = {
  hero: 'https://storage.googleapis.com/webild/default/templates/med-spa/hero/hero.webp',
  services: [
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service1.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service2.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service3.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service4.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service5.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/services/service6.webp',
  ],
  results: [1,2,3,4,5,6,7].flatMap(i => [
    `https://storage.googleapis.com/webild/default/templates/med-spa/results/before-${i}.webp`,
    `https://storage.googleapis.com/webild/default/templates/med-spa/results/after-${i}.webp`,
  ]),
  team: [
    'https://storage.googleapis.com/webild/default/templates/med-spa/team/team-doctor-1.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/team/team-doctor-2.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-1.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-2.webp',
    'https://storage.googleapis.com/webild/default/templates/med-spa/team/team-assistant-3.webp',
  ],
};

const root = path.resolve(process.cwd(), 'public/images');
fs.mkdirSync(path.join(root, 'hero'), { recursive: true });
fs.mkdirSync(path.join(root, 'services'), { recursive: true });
fs.mkdirSync(path.join(root, 'results'), { recursive: true });
fs.mkdirSync(path.join(root, 'team'), { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

const tasks = [
  download(ASSETS.hero, path.join(root, 'hero/hero.webp')),
  ...ASSETS.services.map((u, i) => download(u, path.join(root, `services/service${i+1}.webp`))),
  ...ASSETS.results.map((u) => {
    const name = path.basename(new URL(u).pathname);
    return download(u, path.join(root, `results/${name}`));
  }),
  ...ASSETS.team.map((u) => {
    const name = path.basename(new URL(u).pathname);
    return download(u, path.join(root, `team/${name}`));
  }),
];

await Promise.all(tasks);
console.log('Downloaded', tasks.length, 'assets.');