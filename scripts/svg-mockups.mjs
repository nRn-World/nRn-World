// Bespoke animated baby-blue mini-UI illustrations for each nRnWorld product
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C } from './svg-core.mjs';

const ICONS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'icons');
export const iconUri = (file) => `data:image/png;base64,${fs.readFileSync(path.join(ICONS_DIR, file)).toString('base64')}`;

export const HUB_CARDS = [
  { file: 'hub-fvd.svg', title: 'FlashVideoDownloader', sub: 'CHROME WEB STORE · VIDEO', icon: 'fvd.png' },
  { file: 'hub-aam.svg', title: 'AutoAccountMaker', sub: 'CHROME WEB STORE · SIGNUP', icon: 'aam.png' },
  { file: 'hub-pls.svg', title: 'PrivateLinkSaver', sub: 'CHROME WEB STORE · VAULT', icon: 'pls.png' },
  { file: 'hub-notepin.svg', title: 'NotePin', sub: 'CHROME WEB STORE · NOTES', icon: 'notepin.png' },
  { file: 'hub-newnewz.svg', title: 'NewNewz', sub: 'CHROME WEB STORE · 3D GLOBE', icon: 'newnewz.png' },
  { file: 'hub-donetogether.svg', title: 'DoneTogether', sub: 'GOOGLE PLAY · LIVE SYNC', icon: 'donetogether.png', highlight: true },
];

export const MOCKUPS = {

  fvd: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">STREAM DETECTOR · ACTIVE</text>
  <rect x="34" y="56" width="432" height="58" rx="8" fill="${C.panel2}" stroke="${C.border}"/>
  <rect x="46" y="68" width="46" height="34" rx="6" fill="rgba(137,207,240,0.14)" stroke="${C.borderHi}"/>
  <polygon points="65,78 65,92 77,85" fill="${C.blue}" class="breathe"/>
  <text x="104" y="81" class="sans" font-size="12" font-weight="600" fill="${C.text}">video_stream_1080p.mp4</text>
  <text x="104" y="98" class="mono" font-size="9.5" fill="${C.muted}">1080p · HLS / MP4 · 48.2 MB</text>
  <rect x="384" y="72" width="70" height="24" rx="12" fill="${C.blue}"/>
  <text x="419" y="87.5" text-anchor="middle" class="mono" font-size="9.5" font-weight="700" fill="#040405">SAVE ↓</text>
  <rect x="34" y="128" width="432" height="68" rx="8" fill="#060a11" stroke="${C.border}"/>
  <text x="48" y="149" class="mono" font-size="10" fill="${C.blueHi}">DOWNLOADING · LOCAL STORAGE</text>
  <text x="452" y="149" text-anchor="end" class="mono" font-size="10" fill="${C.blue}">78% · 12.4 MB/s</text>
  <rect x="48" y="162" width="404" height="8" rx="4" fill="#111c2d"/>
  <rect x="48" y="162" width="316" height="8" rx="4" fill="${C.blue}">
    <animate attributeName="width" values="110;360;316" dur="4.2s" repeatCount="indefinite"/>
  </rect>
  <line x1="48" y1="166" x2="364" y2="166" stroke="${C.blueHi}" stroke-width="2" stroke-dasharray="10 14" class="flow"/>
  <text x="48" y="185" class="mono" font-size="9" fill="${C.dim}">PAUSE · RESUME · PREVIEW · ZERO CLOUD</text>`,

  aam: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">ONE-CLICK REGISTRATION FLOW</text>
  <rect x="34" y="58" width="126" height="62" rx="8" fill="${C.panel2}" stroke="${C.borderHi}"/>
  <text x="97" y="83" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blue}">01 · INBOX</text>
  <text x="97" y="102" text-anchor="middle" class="sans" font-size="11" fill="${C.text}">Temp E-mail</text>
  <line x1="160" y1="89" x2="188" y2="89" stroke="${C.blue}" stroke-width="1.4" stroke-dasharray="4 4" class="flow"/>
  <rect x="188" y="58" width="124" height="62" rx="8" fill="${C.panel2}" stroke="${C.borderHi}"/>
  <text x="250" y="83" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blue}">02 · FORM</text>
  <text x="250" y="102" text-anchor="middle" class="sans" font-size="11" fill="${C.text}">Smart Fill</text>
  <line x1="312" y1="89" x2="340" y2="89" stroke="${C.blue}" stroke-width="1.4" stroke-dasharray="4 4" class="flow"/>
  <rect x="340" y="58" width="126" height="62" rx="8" fill="${C.panel2}" stroke="${C.blue}"/>
  <text x="403" y="83" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blueHi}">03 · VERIFY</text>
  <text x="403" y="102" text-anchor="middle" class="sans" font-size="11" fill="${C.text}">OTP Entered ✓</text>
  <rect x="34" y="136" width="432" height="60" rx="8" fill="#060a11" stroke="${C.border}"/>
  <text x="48" y="156" class="mono" font-size="9.5" fill="${C.muted}">VERIFICATION CODE DETECTED</text>
  ${['4', '8', '2', '9', '1', '7'].map((d, i) => `
  <rect x="${48 + i * 38}" y="164" width="30" height="24" rx="5" fill="${C.panel2}" stroke="${C.blue}" stroke-opacity="0.7" class="twinkle" style="animation-delay:${(i * 0.25).toFixed(2)}s"/>
  <text x="${63 + i * 38}" y="180" text-anchor="middle" class="mono" font-size="12" font-weight="700" fill="${C.blueHi}">${d}</text>`).join('')}
  <text x="452" y="180" text-anchor="end" class="mono" font-size="10" fill="${C.blue}">LOCAL VAULT ✓</text>`,

  pls: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">ENCRYPTED BOOKMARK VAULT</text>
  <rect x="34" y="56" width="174" height="140" rx="10" fill="${C.panel2}" stroke="${C.borderHi}"/>
  <circle cx="121" cy="105" r="24" fill="none" stroke="${C.blue}" stroke-opacity="0.4" class="ripple"/>
  <rect x="97" y="88" width="48" height="36" rx="7" fill="rgba(137,207,240,0.14)" stroke="${C.blue}" stroke-width="1.6"/>
  <path d="M107 88 V78 A14 14 0 0 1 135 78 V88" fill="none" stroke="${C.blue}" stroke-width="1.8"/>
  <circle cx="121" cy="105" r="4" fill="${C.blueHi}" class="breathe"/>
  <text x="121" y="146" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="${C.blueHi}">AES-256 LOCKED</text>
  <text x="121" y="166" text-anchor="middle" class="mono" font-size="14" fill="${C.blue}" letter-spacing="5">••••••</text>
  <text x="121" y="184" text-anchor="middle" class="mono" font-size="8.5" fill="${C.dim}">ZERO PLAINTEXT</text>
  ${[
    { y: 56, name: 'Private Research', count: '42 links' },
    { y: 104, name: 'Dev Resources', count: '118 links' },
    { y: 152, name: 'Encrypted Sync', count: 'ACTIVE' },
  ].map((r, i) => `
  <rect x="222" y="${r.y}" width="244" height="42" rx="8" fill="#060a11" stroke="${i === 2 ? C.blue : C.border}"/>
  <circle cx="238" cy="${r.y + 21}" r="3.5" fill="${C.blue}" class="${i === 2 ? 'breathe' : ''}"/>
  <text x="252" y="${r.y + 25}" class="sans" font-size="11.5" font-weight="600" fill="${C.text}">${r.name}</text>
  <text x="454" y="${r.y + 25}" text-anchor="end" class="mono" font-size="9.5" fill="${C.blue}">${r.count}</text>`).join('')}`,

  notepin: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">WEBPAGE ANCHOR · STICKY NOTES</text>
  <rect x="34" y="56" width="432" height="140" rx="9" fill="#060a11" stroke="${C.border}"/>
  <line x1="34" y1="76" x2="466" y2="76" stroke="${C.border}"/>
  <circle cx="48" cy="66" r="3" fill="${C.borderHi}"/>
  <circle cx="59" cy="66" r="3" fill="${C.borderHi}"/>
  <text x="74" y="69" class="mono" font-size="9" fill="${C.dim}">https://any-website.com/article</text>
  <rect x="50" y="92" width="160" height="8" rx="4" fill="#162133"/>
  <rect x="50" y="108" width="132" height="6" rx="3" fill="#111a28"/>
  <rect x="50" y="122" width="148" height="6" rx="3" fill="#111a28"/>
  <rect x="50" y="148" width="124" height="6" rx="3" fill="#111a28"/>
  <rect x="234" y="84" width="214" height="98" rx="9" fill="#0d1c2e" stroke="${C.blue}" stroke-width="1.3"/>
  <circle cx="249" cy="100" r="3.5" fill="${C.blue}" class="breathe"/>
  <text x="260" y="103" class="mono" font-size="9.5" font-weight="700" fill="${C.blueHi}">PINNED NOTE</text>
  <text x="248" y="124" class="sans" font-size="11.5" fill="${C.text}">Remember API rate limit</text>
  <text x="248" y="141" class="sans" font-size="11.5" fill="${C.text}">&amp; review section 4 later.</text>
  <rect x="383" y="131" width="6" height="12" fill="${C.blueHi}" class="blink"/>
  <text x="248" y="168" class="mono" font-size="9" fill="${C.blue}">AUTO-SAVED · WORKS OFFLINE</text>`,

  newnewz: `
  <text x="38" y="44" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">3D GLOBE · LIVE LOCAL FEEDS</text>
  <circle cx="152" cy="166" r="90" fill="rgba(137,207,240,0.05)" stroke="${C.blue}" stroke-width="1.4"/>
  <ellipse cx="152" cy="166" rx="46" ry="90" fill="none" stroke="${C.blue}" stroke-opacity="0.4" stroke-dasharray="6 4" class="flow"/>
  <ellipse cx="152" cy="166" rx="90" ry="32" fill="none" stroke="${C.blue}" stroke-opacity="0.34" stroke-dasharray="5 5" class="flow-r"/>
  <ellipse cx="152" cy="166" rx="90" ry="64" fill="none" stroke="${C.blue}" stroke-opacity="0.22"/>
  <line x1="62" y1="166" x2="242" y2="166" stroke="${C.blue}" stroke-opacity="0.3"/>
  <line x1="152" y1="76" x2="152" y2="256" stroke="${C.blue}" stroke-opacity="0.3"/>
  <circle cx="164" cy="120" r="8" fill="none" stroke="${C.blueHi}" stroke-width="1.2" class="ripple"/>
  <circle cx="164" cy="120" r="4.5" fill="${C.blueHi}"/>
  <circle cx="118" cy="158" r="3.5" fill="${C.blue}" class="twinkle"/>
  <circle cx="198" cy="176" r="3.5" fill="${C.blue}" class="twinkle" style="animation-delay:0.9s"/>
  <rect x="264" y="64" width="206" height="222" rx="10" fill="#060a11" stroke="${C.border}"/>
  <circle cx="282" cy="84" r="3" fill="${C.blueHi}" class="breathe"/>
  <text x="293" y="88" class="mono" font-size="10" font-weight="700" fill="${C.blueHi}">STOCKHOLM · LIVE</text>
  <line x1="278" y1="98" x2="456" y2="98" stroke="${C.border}"/>
  ${[
    { y: 118, tag: 'LOCAL PRESS', h: 'Södermalm traffic update' },
    { y: 168, tag: 'POLICE FEED', h: 'Official district bulletin' },
    { y: 218, tag: 'COMMUNITY', h: 'Neighbourhood discussion' },
  ].map((it) => `
  <text x="280" y="${it.y}" class="mono" font-size="8.5" fill="${C.blue}">${it.tag}</text>
  <text x="280" y="${it.y + 16}" class="sans" font-size="11.5" font-weight="600" fill="${C.text}">${it.h}</text>
  <line x1="278" y1="${it.y + 28}" x2="456" y2="${it.y + 28}" stroke="${C.border}" stroke-opacity="0.5"/>`).join('')}
  <text x="280" y="272" class="mono" font-size="9" fill="${C.blue}">8 LANGUAGES · BADGE ALERTS</text>`,

  parkisthlm: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">STOCKHOLM STREET PARKING MAP</text>
  <rect x="34" y="56" width="268" height="140" rx="9" fill="#060a11" stroke="${C.border}"/>
  <path d="M46 112 Q120 96 196 120 T292 104" fill="none" stroke="${C.borderHi}" stroke-width="3"/>
  <path d="M46 112 Q120 96 196 120 T292 104" fill="none" stroke="${C.blue}" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="8 16" class="flow"/>
  <path d="M98 62 L124 190 M214 62 L192 190" fill="none" stroke="${C.border}" stroke-width="2"/>
  <circle cx="186" cy="118" r="14" fill="none" stroke="${C.blueHi}" stroke-width="1.2" class="ripple"/>
  ${[
    { x: 108, y: 102, l: 'P' },
    { x: 186, y: 118, l: 'P' },
    { x: 248, y: 92, l: 'P' },
    { x: 146, y: 156, l: 'P' },
  ].map((p, i) => `
  <circle cx="${p.x}" cy="${p.y}" r="11" fill="${i === 1 ? C.blue : 'rgba(137,207,240,0.18)'}" stroke="${C.blue}"/>
  <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="${i === 1 ? '#040405' : C.blueHi}">${p.l}</text>`).join('')}
  <rect x="314" y="56" width="152" height="140" rx="9" fill="${C.panel2}" stroke="${C.borderHi}"/>
  <text x="328" y="80" class="mono" font-size="9.5" fill="${C.blue}">TAXA 3 · ACTIVE</text>
  <text x="328" y="106" class="serif" font-size="22" fill="${C.text}">15 kr/h</text>
  <text x="328" y="126" class="mono" font-size="9.5" fill="${C.muted}">MON–FRI 07–19</text>
  <line x1="328" y1="140" x2="452" y2="140" stroke="${C.border}"/>
  <text x="328" y="160" class="sans" font-size="12" font-weight="700" fill="${C.blueHi}">9,200+ spots</text>
  <text x="328" y="178" class="mono" font-size="9" fill="${C.dim}">PRICES &amp; LIMITS</text>`,

  donetogether: `
  <text x="36" y="42" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.2">SHARED LISTS · REAL-TIME SYNC</text>
  <rect x="366" y="29" width="100" height="20" rx="10" fill="rgba(137,207,240,0.12)" stroke="${C.blue}" stroke-opacity="0.6"/>
  <circle cx="380" cy="39" r="3" fill="${C.blue}" class="breathe"/>
  <text x="390" y="42.5" class="mono" font-size="9" fill="${C.blueHi}">LIVE SYNC</text>
  ${[
    { y: 58, done: true, t: 'Milk, oats &amp; fresh coffee', who: 'SYNCED' },
    { y: 104, done: true, t: 'Book family dinner Friday', who: 'SYNCED' },
    { y: 150, done: false, t: 'Pick up parcel before 18:00', who: 'SHARED' },
  ].map((row, idx) => `
  <rect x="34" y="${row.y}" width="432" height="38" rx="8" fill="${row.done ? '#060a11' : C.panel2}" stroke="${row.done ? C.border : C.blue}"/>
  <rect x="48" y="${row.y + 10}" width="18" height="18" rx="5" fill="${row.done ? C.blue : 'none'}" stroke="${C.blue}" class="${idx === 2 ? 'breathe' : ''}"/>
  ${row.done ? `<path d="M52 ${row.y + 19} l3.5 3.5 l6.5 -7" fill="none" stroke="#040405" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
  <text x="78" y="${row.y + 23}" class="sans" font-size="12" fill="${row.done ? C.muted : C.text}">${row.t}</text>
  <text x="452" y="${row.y + 22.5}" text-anchor="end" class="mono" font-size="9" fill="${C.blue}">${row.who}</text>`).join('')}`,
};
