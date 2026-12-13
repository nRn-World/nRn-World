import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { navPillSvg, sectionBannerSvg, footerBannerSvg } from './svg-core.mjs';
import { nrnHeaderBannerSvg } from './svg-header.mjs';
import { mapCardSvg } from './svg-map.mjs';
import { storyEditorialCard } from './svg-story.mjs';
import { tallProjectCard, wideFeatureCard, aboutEditorialCard, hubMiniCardSvg, nrnworldBannerSvg } from './svg-cards.mjs';
import { MOCKUPS, HUB_CARDS, iconUri } from './svg-mockups.mjs';
import { techIconSvg, TECH_ITEMS } from './svg-tech.mjs';
import { languagesRingSvg, numbersCardSvg, activityWaveSvg } from './svg-stats.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets');
fs.mkdirSync(OUT, { recursive: true });

// Remove any old SVG files (never touch orbit.webp!)
for (const f of fs.readdirSync(OUT)) {
  if (f.endsWith('.svg')) fs.unlinkSync(path.join(OUT, f));
}

let count = 0;
function save(name, svg) {
  fs.writeFileSync(path.join(OUT, name), svg, 'utf8');
  count++;
}

// 1. Metallic Baby-Blue nRn Header Banner + Navigation Pills
save('header-nrn.svg', nrnHeaderBannerSvg());
const NAV = [
  ['nav-about.svg', '01', 'About', 100],
  ['nav-website.svg', '02', 'Website', 112],
  ['nav-extensions.svg', '03', 'Extensions', 130],
  ['nav-apps.svg', '04', 'Play Apps', 124],
  ['nav-tech.svg', '05', 'Tech', 94],
  ['nav-stats.svg', '06', 'Stats', 100],
  ['nav-contact.svg', '07', 'Contact', 112],
];
for (const [f, code, label, w] of NAV) save(f, navPillSvg(code, label, w));

// 2. Editorial Section Banners
save('section-about.svg', sectionBannerSvg({
  code: '01', kicker: 'About',
  heading: 'I dream. I build. I share.',
  italic: 'Free software crafted independently in Stockholm, Sweden.',
  lead1: 'Under nRnWorld I build browser extensions, mobile apps, desktop tools and websites that solve everyday problems cleanly.',
  lead2: 'Local-first privacy, fast interfaces, and real utility without unnecessary clutter.',
}));
save('section-website.svg', sectionBannerSvg({
  code: '02', kicker: 'Website & Prompts',
  heading: 'nrnworld.one & SecretPrompts',
  italic: 'One home for every release — and a growing gallery of AI prompts with real example images.',
  lead1: 'Explore all nRnWorld tools, live demos and SecretPrompts — currently 56 curated prompts and growing daily.',
}));
save('section-extensions.svg', sectionBannerSvg({
  code: '03', kicker: 'Browser Extensions',
  heading: 'Five live extensions for Chrome & Firefox',
  italic: 'Fast, lightweight tools built for video, bookmarks, notes, testing and live global news.',
  lead1: 'Every extension is published on both Chrome Web Store and Firefox Add-ons with source repositories on GitHub.',
}));
save('section-apps.svg', sectionBannerSvg({
  code: '04', kicker: 'Google Play Apps',
  heading: 'Android apps built for daily life',
  italic: 'Navigating Stockholm street parking and keeping families in sync in real time.',
  lead1: 'Published live on Google Play and engineered for speed, clarity and everyday reliability.',
}));
save('section-tech.svg', sectionBannerSvg({
  code: '05', kicker: 'Tech Stack',
  heading: 'Tools I ship with every day',
  italic: 'Verified directly from the languages and frameworks across nRnWorld repositories.',
  lead1: 'TypeScript, JavaScript, React, Vite, C#, Kotlin, Python, Android, Electron, Cloudflare Workers and Firebase.',
}));
save('section-stats.svg', sectionBannerSvg({
  code: '06', kicker: 'GitHub Stats',
  heading: 'By the numbers',
  italic: 'Live metrics, top languages and contribution activity across public repositories.',
  lead1: '36 public repositories, 86 stars, 266 followers and over 3,800 contributions since 2023.',
}));
save('section-contact.svg', sectionBannerSvg({
  code: '07', kicker: 'Contact',
  heading: 'Say hello',
  italic: 'Feedback, ideas or collaborations — always open to connect.',
  lead1: 'Reach out directly via bynrnworld@gmail.com or explore everything at nrnworld.one.',
}));

// 3. Dot-Matrix Map (Diyarbakir <-> Stockholm) + Story & About Card + Website & Clickable 6-App Hub Grid
save('map.svg', mapCardSvg());
save('story.svg', storyEditorialCard());
save('about.svg', aboutEditorialCard());
save('card-nrnworld.svg', nrnworldBannerSvg());
for (const h of HUB_CARDS) {
  save(h.file, hubMiniCardSvg({ title: h.title, sub: h.sub, iconDataUri: iconUri(h.icon), highlight: h.highlight }));
}

// 4. Five Browser Extensions
save('ext-fvd.svg', tallProjectCard({
  code: '03 · 01', kind: 'Extension',
  title: 'FlashVideoDownloader',
  italic: 'Detect and save open web videos in one click.',
  line1: 'Captures open MP4, WEBM and HLS streams with instant',
  line2: 'preview, pause/resume and private local download history.',
  tags: ['Chrome & FF', 'MP4 / HLS', 'Local-First'],
  mockup: MOCKUPS.fvd,
}));
save('ext-aam.svg', tallProjectCard({
  code: '03 · 02', kind: 'Extension',
  title: 'AutoAccountMaker',
  italic: 'One-click sign-up & verification testing.',
  line1: 'Creates temporary e-mail addresses, fills registration forms,',
  line2: 'enters OTP codes and saves test credentials locally.',
  tags: ['Chrome & FF', 'Temp Mail', '7 Languages'],
  mockup: MOCKUPS.aam,
}));
save('ext-pls.svg', tallProjectCard({
  code: '03 · 03', kind: 'Extension',
  title: 'PrivateLinkSaver',
  italic: 'Encrypted bookmark vault behind a master password.',
  line1: 'Organize links with folders, tags and instant search,',
  line2: 'protected by optional AES-256 encryption and cloud sync.',
  tags: ['Chrome & FF', 'AES-256', 'Encrypted Sync'],
  mockup: MOCKUPS.pls,
}));
save('ext-notepin.svg', tallProjectCard({
  code: '03 · 04', kind: 'Extension',
  title: 'NotePin',
  italic: 'Sticky notes anchored right onto any webpage.',
  line1: 'Pin floating notes directly where you need them — auto-saved',
  line2: 'while you type, searchable across sites and offline-ready.',
  tags: ['Chrome & FF', 'Offline Ready', 'React + Vite'],
  mockup: MOCKUPS.notepin,
}));
save('ext-newnewz.svg', wideFeatureCard({
  code: '03 · 05', kind: '3D Globe Extension',
  title: 'NewNewz',
  italic: 'Turn the entire planet into your personal local newspaper.',
  line1: 'Spin an interactive 3D globe and click any street, neighbourhood or city',
  line2: 'to read live local press, official police feeds and local forums in',
  line3: '8 languages — with favourite-place watching and live unread alerts.',
  tags: ['Chrome & FF', '3D Globe', 'Police Feeds', '8 Languages'],
  mockup: MOCKUPS.newnewz,
}));

// 5. Two Google Play Apps
save('app-parkisthlm.svg', tallProjectCard({
  code: '04 · 01', kind: 'Google Play',
  title: 'ParkiSthlm',
  italic: 'Stockholm street parking made crystal clear.',
  line1: 'Interactive parking map showing official tax zones, live prices,',
  line2: 'time limits and over 9,200 parkings across Stockholm.',
  tags: ['Google Play', '9,200+ Spots', 'Stockholm'],
  mockup: MOCKUPS.parkisthlm,
}));
save('app-donetogether.svg', tallProjectCard({
  code: '04 · 02', kind: 'Google Play',
  title: 'DoneTogether',
  italic: 'Shared lists synced live for families and teams.',
  line1: 'Create shared to-do and shopping lists where every check-off',
  line2: 'updates in real time across everyone’s phone.',
  tags: ['Google Play', 'Live Sync', 'Android'],
  mockup: MOCKUPS.donetogether,
}));

// 6. Tech Stack Vector Tiles
for (const item of TECH_ITEMS) save(item.file, techIconSvg(item));

// 7. Stats, Languages & Activity Wave
save('languages.svg', languagesRingSvg([
  { name: 'TypeScript', count: 20 },
  { name: 'JavaScript', count: 10 },
  { name: 'C#', count: 2 },
  { name: 'Kotlin', count: 1 },
  { name: 'Python', count: 1 },
  { name: 'C++', count: 1 },
]));
save('stats.svg', numbersCardSvg({
  repos: 36, stars: 86, followers: 266, contributions: '3,896', streak: 11, longest: 21,
}));
save('activity.svg', activityWaveSvg());

// 8. Footer Banner
save('footer.svg', footerBannerSvg());

console.log(`Generated ${count} animated baby-blue SVGs in assets/`);
