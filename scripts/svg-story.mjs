// Editorial magazine-style About story card for nRnWorld (1000x368)
import { C, esc, svgDoc, frame } from './svg-core.mjs';

const LEFT_P1 = [
  'Behind nRnWorld is an independent builder born in 1986 with a deep',
  'passion for music, coding, and constantly learning new things — and',
  'just as passionate about sharing knowledge and helping others grow.',
];

const LEFT_P2 = [
  'Every project I create is shared openly and free of charge for',
  'educational purposes. You are welcome to study, learn from, and build',
  'upon my work, as long as it is not used commercially without permission.',
];

const RIGHT_P1 = [
  'Outside of code, I love football — whether watching a match live or',
  'from the sofa. I am a calm person who prefers to think things through',
  'before speaking, and I always value quality over noise.',
];

const RIGHT_P2 = [
  'Today I work in the data center industry. My biggest dream is to one',
  'day make a living from the projects I create — not there yet, but it',
  'is what drives me to keep building, improving, and sharing via nRnWorld.',
];

function renderLines(lines, x, startY, step = 20) {
  return lines.map((l, i) => `<text x="${x}" y="${startY + i * step}" class="sans" font-size="13" fill="${C.muted}">${esc(l)}</text>`).join('\n');
}

export function storyEditorialCard() {
  const w = 1000;
  const h = 368;
  const pills = [
    { x: 28, w: 164, t: 'BORN 1986 · STOCKHOLM' },
    { x: 204, w: 184, t: 'DATA CENTER INDUSTRY' },
    { x: 400, w: 158, t: 'MUSIC & FOOTBALL' },
    { x: 570, w: 196, t: 'FREE FOR EDUCATIONAL USE' },
    { x: 778, w: 194, t: 'QUALITY OVER NOISE' },
  ];

  return svgDoc({
    w, h,
    title: 'The story behind nRnWorld — music, coding, football, data centers and open learning',
    body: `${frame(w, h, 16, 'glowR')}
<g class="fade">
  <circle cx="34" cy="34" r="2.8" fill="${C.blue}" class="breathe"/>
  <text x="48" y="38" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.6">01 · STORY  ·  BEHIND NRNWORLD</text>
  <text x="972" y="38" text-anchor="end" class="mono" font-size="10" fill="${C.dim}">QUALITY OVER NOISE</text>
</g>
<line x1="28" y1="54" x2="972" y2="54" stroke="${C.border}" stroke-dasharray="944" class="draw" style="--len:944"/>

<!-- Pull Quote -->
<rect x="28" y="72" width="3" height="28" rx="1.5" fill="${C.blue}" class="breathe"/>
<text x="44" y="92" class="it" font-size="18.5" fill="${C.blueHi}">“Building openly, learning constantly, and sharing knowledge freely through nRnWorld.”</text>

<!-- Two-Column Editorial Bio -->
<g class="rise" style="animation-delay:0.12s">
  ${renderLines(LEFT_P1, 28, 134)}
  ${renderLines(LEFT_P2, 28, 214)}
</g>

<line x1="498" y1="122" x2="498" y2="274" stroke="${C.border}" stroke-dasharray="4 4"/>

<g class="rise" style="animation-delay:0.22s">
  ${renderLines(RIGHT_P1, 522, 134)}
  ${renderLines(RIGHT_P2, 522, 214)}
</g>

<!-- Bottom Trait Pills -->
<line x1="28" y1="298" x2="972" y2="298" stroke="${C.border}" stroke-opacity="0.7"/>
${pills.map((p) => `
<rect x="${p.x}" y="316" width="${p.w}" height="28" rx="7" fill="${C.panel2}" stroke="${C.border}"/>
<text x="${p.x + p.w / 2}" y="334" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blueHi}" letter-spacing="0.5">${esc(p.t)}</text>`).join('')}`,
  });
}
