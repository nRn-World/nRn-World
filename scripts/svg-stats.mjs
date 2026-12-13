// Ferhat-grade baby-blue GitHub Stats: animated radial ring, editorial stats & live-pulse 90-day wave
import { C, esc, svgDoc, frame } from './svg-core.mjs';

export function languagesRingSvg(langs) {
  const w = 500;
  const h = 264;
  const total = langs.reduce((s, l) => s + l.count, 0) || 1;
  const top = langs[0];
  const topPct = Math.round((top.count / total) * 100);
  const r = 64;
  const circ = 2 * Math.PI * r;
  const shades = ['#BAE6FD', '#89CFF0', '#5BB8E8', '#38BDF8', '#0284C7', '#1E3A5F'];

  let offset = 0;
  const arcs = langs.map((l, i) => {
    const len = (l.count / total) * circ;
    const seg = `<circle cx="118" cy="148" r="${r}" fill="none" stroke="${shades[i % shades.length]}" stroke-width="11" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 118 148)" class="fade" style="animation-delay:${(0.12 + i * 0.1).toFixed(2)}s"/>`;
    offset += len;
    return seg;
  }).join('');

  const rows = langs.map((l, i) => {
    const y = 84 + i * 28;
    const pct = ((l.count / total) * 100).toFixed(1);
    const barW = Math.max(8, Math.round((l.count / total) * 110));
    return `
<g class="rise" style="animation-delay:${(0.14 + i * 0.08).toFixed(2)}s">
  <circle cx="232" cy="${y - 4}" r="3.5" fill="${shades[i % shades.length]}"/>
  <text x="244" y="${y}" class="sans" font-size="12" fill="${C.text}">${esc(l.name)}</text>
  <rect x="330" y="${y - 8}" width="110" height="5" rx="2.5" fill="#111a28"/>
  <rect x="330" y="${y - 8}" width="${barW}" height="5" rx="2.5" fill="${shades[i % shades.length]}"/>
  <text x="476" y="${y}" text-anchor="end" class="mono" font-size="10.5" fill="${C.blue}">${pct}%</text>
</g>`;
  }).join('');

  return svgDoc({
    w, h, title: 'Most used languages in nRn-World public repositories',
    defs: `<radialGradient id="ringGlow" cx="118" cy="148" r="95" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${C.blue}" stop-opacity="0.18"/><stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>`,
    body: `${frame(w, h, 16)}
<circle cx="118" cy="148" r="95" fill="url(#ringGlow)" class="breathe"/>
<circle cx="28" cy="30" r="2.6" fill="${C.blue}" class="breathe"/>
<text x="40" y="34" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.4">LANGUAGES · PUBLIC REPOS</text>
<line x1="22" y1="48" x2="478" y2="48" stroke="${C.border}" stroke-dasharray="456" class="draw" style="--len:456"/>
<circle cx="118" cy="148" r="${r}" fill="none" stroke="#121b2a" stroke-width="11"/>
<circle cx="118" cy="148" r="${r + 12}" fill="none" stroke="${C.blue}" stroke-opacity="0.18" stroke-dasharray="3 7" class="flow"/>
${arcs}
<g class="fade" style="animation-delay:0.35s">
  <text x="118" y="146" text-anchor="middle" class="serif" font-size="30" fill="${C.text}">${topPct}%</text>
  <text x="118" y="166" text-anchor="middle" class="mono" font-size="10.5" fill="${C.blue}">${esc(top.name.toUpperCase())}</text>
</g>
${rows}
<text x="28" y="244" class="mono" font-size="9.5" fill="${C.dim}">SOURCE · GITHUB API · ${total} CODED REPOS</text>`,
  });
}

export function numbersCardSvg({ repos, stars, followers, contributions, streak, longest }) {
  const w = 500;
  const h = 264;
  const cells = [
    { x: 24, y: 66, val: contributions, lbl: 'CONTRIBUTIONS' },
    { x: 180, y: 66, val: String(repos), lbl: 'PUBLIC REPOS' },
    { x: 336, y: 66, val: String(stars), lbl: 'TOTAL STARS' },
    { x: 24, y: 154, val: String(followers), lbl: 'FOLLOWERS' },
    { x: 180, y: 154, val: `${streak}d`, lbl: 'CURRENT STREAK' },
    { x: 336, y: 154, val: `${longest}d`, lbl: 'LONGEST STREAK' },
  ];
  return svgDoc({
    w, h, title: 'nRn-World GitHub statistics by the numbers',
    body: `${frame(w, h, 16, 'glowR')}
<circle cx="28" cy="30" r="2.6" fill="${C.blue}" class="breathe"/>
<text x="40" y="34" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.4">BY THE NUMBERS · @nRn-World</text>
<line x1="22" y1="48" x2="478" y2="48" stroke="${C.border}" stroke-dasharray="456" class="draw" style="--len:456"/>
${cells.map((c, i) => `
<g class="rise" style="animation-delay:${(0.1 + i * 0.08).toFixed(2)}s">
  <rect x="${c.x}" y="${c.y}" width="142" height="74" rx="10" fill="${C.panel}" stroke="${C.border}"/>
  <text x="${c.x + 14}" y="${c.y + 40}" class="serif" font-size="28" fill="${C.text}">${esc(c.val)}</text>
  <text x="${c.x + 14}" y="${c.y + 59}" class="mono" font-size="9.5" fill="${C.blue}" letter-spacing="0.8">${esc(c.lbl)}</text>
</g>`).join('')}
<text x="24" y="248" class="mono" font-size="9.5" fill="${C.dim}">ACTIVE ON GITHUB SINCE MAY 2023</text>`,
  });
}

export function activityWaveSvg() {
  const w = 1000;
  const h = 228;
  const pts = [
    12, 18, 8, 24, 15, 38, 10, 14, 46, 22, 16, 28, 12, 62, 19, 14, 34, 24, 10, 52,
    18, 22, 14, 74, 28, 16, 20, 44, 18, 12, 92, 36, 24, 18, 48, 26, 14, 38, 20, 58,
    22, 16, 30, 68, 28, 18, 42, 24, 14, 36,
  ];
  const baseY = 188;
  const stepX = 936 / (pts.length - 1);
  const coords = pts.map((v, i) => [32 + i * stepX, baseY - Math.round(v * 1.15)]);
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L968,${baseY} L32,${baseY} Z`;
  const [px, py] = coords[30];

  return svgDoc({
    w, h, title: 'nRnWorld contribution activity rhythm',
    defs: `<linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${C.blue}" stop-opacity="0.34"/><stop offset="100%" stop-color="${C.blue}" stop-opacity="0.01"/></linearGradient>`,
    body: `${frame(w, h, 16)}
<circle cx="34" cy="30" r="2.6" fill="${C.blue}" class="breathe"/>
<text x="46" y="34" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.4">CONTRIBUTION RHYTHM · 3,896 TOTAL CONTRIBUTIONS</text>
<text x="968" y="34" text-anchor="end" class="mono" font-size="10.5" fill="${C.muted}">CURRENT STREAK 11d · BEST 21d</text>
<line x1="28" y1="48" x2="972" y2="48" stroke="${C.border}" stroke-dasharray="944" class="draw" style="--len:944"/>
<line x1="32" y1="108" x2="968" y2="108" stroke="${C.border}" stroke-dasharray="3 5" stroke-opacity="0.6"/>
<line x1="32" y1="148" x2="968" y2="148" stroke="${C.border}" stroke-dasharray="3 5" stroke-opacity="0.6"/>
<path d="${areaD}" fill="url(#waveFill)" class="fade" style="animation-delay:0.35s"/>
<path id="waveLine" d="${lineD}" fill="none" stroke="${C.blue}" stroke-width="2" stroke-linejoin="round" stroke-dasharray="1800" class="draw" style="--len:1800;animation-delay:0.15s"/>
<!-- Traveling light pulse along the activity wave -->
<g opacity="0">
  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur="5.6s" begin="1.2s" repeatCount="indefinite"/>
  <animateMotion dur="5.6s" begin="1.2s" repeatCount="indefinite">
    <mpath href="#waveLine" xlink:href="#waveLine"/>
  </animateMotion>
  <circle r="7" fill="${C.blue}" opacity="0.24"/>
  <circle r="2.8" fill="${C.blueHi}"/>
</g>
<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${baseY}" stroke="${C.blueHi}" stroke-opacity="0.55" stroke-dasharray="3 3"/>
<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="none" stroke="${C.blueHi}" stroke-width="1.2" class="ripple"/>
<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${C.blueHi}"/>
<line x1="32" y1="${baseY}" x2="968" y2="${baseY}" stroke="${C.borderHi}"/>
<text x="32" y="208" class="mono" font-size="9.5" fill="${C.dim}">SHIPPING EXTENSIONS, APPS &amp; TOOLS CONTINUOUSLY</text>
<text x="968" y="208" text-anchor="end" class="mono" font-size="9.5" fill="${C.blue}">GITHUB.COM/NRN-WORLD</text>`,
  });
}
