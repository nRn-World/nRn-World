// Carbon-black (#0a0a0c -> #040405) + Baby Blue (#89CFF0) editorial SVG core
// Full Ferhat-style CSS & SMIL motion suite in baby blue

export const C = {
  bg0: '#0a0a0c',
  bg1: '#040405',
  panel: '#080c12',
  panel2: '#0d1420',
  border: '#1c2b3a',
  borderHi: '#2c4660',
  blue: '#89CFF0',       // Baby Blue primary
  blueHi: '#BAE6FD',     // Bright Baby Blue highlight
  blueMid: '#5BB8E8',    // Mid Baby Blue
  blueDim: '#244763',    // Muted Baby Blue stroke
  text: '#F2F8FC',
  muted: '#94A3B8',
  dim: '#64748B',
  serif: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif",
  sans: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif",
  mono: "'Cascadia Code', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
};

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function svgDoc({ w, h, title, defs = '', extraCss = '', body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${C.bg0}"/>
    <stop offset="100%" stop-color="${C.bg1}"/>
  </linearGradient>
  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
    <path d="M48 0H0V48" fill="none" stroke="${C.blue}" stroke-opacity="0.065" stroke-width="1"/>
  </pattern>
  <radialGradient id="glow" cx="18%" cy="0%" r="65%">
    <stop offset="0%" stop-color="${C.blue}" stop-opacity="0.11"/>
    <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="glowR" cx="82%" cy="12%" r="60%">
    <stop offset="0%" stop-color="${C.blue}" stop-opacity="0.09"/>
    <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="lineFade" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="${C.blue}" stop-opacity="0"/>
    <stop offset="18%" stop-color="${C.blue}" stop-opacity="0.65"/>
    <stop offset="82%" stop-color="${C.blue}" stop-opacity="0.65"/>
    <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
  </linearGradient>
  ${defs}
  <style>
    .serif { font-family: ${C.serif}; font-weight: 400; }
    .it { font-family: ${C.serif}; font-style: italic; font-weight: 400; }
    .sans { font-family: ${C.sans}; }
    .mono { font-family: ${C.mono}; }
    .rise { animation: rise .8s cubic-bezier(.16,1,.3,1) backwards; }
    @keyframes rise { from { transform: translateY(8px); } }
    .fade { animation: fade .8s ease-out backwards; }
    @keyframes fade { from { opacity: 0.85; } }
    .breathe { animation: breathe 3.8s ease-in-out infinite; }
    @keyframes breathe { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
    .blink { animation: blink 1.1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .twinkle { animation: twinkle 3.2s ease-in-out infinite; }
    @keyframes twinkle { 0%,100% { opacity: 0.25; } 50% { opacity: 1; } }
    .flow { animation: flow 2.4s linear infinite; }
    @keyframes flow { to { stroke-dashoffset: -24; } }
    .flow-r { animation: flowr 3.6s linear infinite; }
    @keyframes flowr { to { stroke-dashoffset: 24; } }
    .draw { animation: draw 1.4s cubic-bezier(.16,1,.3,1) backwards; }
    @keyframes draw { from { opacity: 0.55; } }
    .kose { animation: kose .7s cubic-bezier(.16,1,.3,1) backwards; }
    @keyframes kose { from { transform: translate(var(--dx, 0px), var(--dy, 0px)); } }
    .pulse { animation: pulse 2.8s ease-in-out infinite; }
    @keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 0.95; } }
    .ripple { transform-box: fill-box; transform-origin: center; animation: ripple 2.8s ease-out infinite; }
    @keyframes ripple { from { transform: scale(.4); opacity: .9; } to { transform: scale(3); opacity: 0; } }
    .marquee { animation: marquee 48s linear infinite; }
    @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-960px); } }
    ${extraCss}
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>
</defs>
${body}
</svg>
`;
}

export function frame(w, h, rx = 16, glowId = 'glow') {
  return `
<rect width="${w}" height="${h}" rx="${rx}" fill="url(#bg)"/>
<rect width="${w}" height="${h}" rx="${rx}" fill="url(#grid)"/>
<rect width="${w}" height="${h}" rx="${rx}" fill="url(#${glowId})"/>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="${rx - 0.5}" fill="none" stroke="${C.border}"/>`;
}

export function navPillSvg(code, label, w = 120) {
  return svgDoc({
    w, h: 34, title: `${code} ${label}`,
    body: `
<rect width="${w}" height="34" rx="8" fill="url(#bg)"/>
<rect x="0.5" y="0.5" width="${w - 1}" height="33" rx="7.5" fill="none" stroke="${C.border}"/>
<circle cx="13" cy="17" r="2.4" fill="${C.blue}" class="breathe"/>
<text x="22" y="20.5" class="mono" font-size="10" fill="${C.blue}">${esc(code)}</text>
<text x="42" y="20.5" class="mono" font-size="10" font-weight="600" fill="${C.text}" letter-spacing="0.5">${esc(label.toUpperCase())}</text>`,
  });
}

export function sectionBannerSvg({ code, kicker, heading, italic, lead1, lead2 = '' }) {
  const w = 1000;
  const h = lead2 ? 210 : 186;
  return svgDoc({
    w, h, title: `${code} · ${kicker} — ${heading}`,
    body: `${frame(w, h, 16)}
<g class="fade" style="animation-delay:0.05s">
  <circle cx="34" cy="36" r="3" fill="${C.blue}" class="breathe"/>
  <text x="48" y="40" class="mono" font-size="11" fill="${C.blue}" letter-spacing="1.6">${esc(code)}  ·  ${esc(kicker.toUpperCase())}</text>
</g>
<line x1="28" y1="54" x2="972" y2="54" stroke="${C.border}" stroke-opacity="0.85" stroke-dasharray="944" class="draw" style="--len:944;animation-delay:0.1s"/>
<g class="rise" style="animation-delay:0.15s">
  <text x="28" y="102" class="serif" font-size="38" fill="${C.text}">${esc(heading)}</text>
</g>
<g class="rise" style="animation-delay:0.25s">
  <text x="28" y="132" class="it" font-size="18" fill="${C.blue}">${esc(italic)}</text>
</g>
<g class="rise" style="animation-delay:0.35s">
  <text x="28" y="162" class="sans" font-size="13.5" fill="${C.muted}">${esc(lead1)}</text>
  ${lead2 ? `<text x="28" y="182" class="sans" font-size="13.5" fill="${C.muted}">${esc(lead2)}</text>` : ''}
</g>`,
  });
}

export function footerBannerSvg() {
  const w = 1000;
  const h = 196;
  const ticks = Array.from({ length: 41 }, (_, i) => {
    const x = 40 + i * 23;
    const tall = i % 5 === 0 ? 12 : 6;
    const cls = i % 5 === 0 ? ` class="twinkle" style="animation-delay:${((i / 5) * 0.35).toFixed(2)}s"` : '';
    return `<line x1="${x}" y1="${176 - tall}" x2="${x}" y2="176" stroke="${C.blue}" stroke-opacity="${i % 5 === 0 ? 0.55 : 0.2}"${cls}/>`;
  }).join('');
  return svgDoc({
    w, h, title: 'nRnWorld — Stockholm — nrnworld.one',
    defs: `<linearGradient id="maskG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="12%" stop-color="#fff"/><stop offset="88%" stop-color="#fff"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="fadeM"><rect width="1000" height="196" fill="url(#maskG)"/></mask>`,
    body: `${frame(w, h, 16, 'glowR')}
<g class="fade">
  <circle cx="34" cy="30" r="2.8" fill="${C.blue}" class="breathe"/>
  <text x="48" y="34" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.6">59°19'N 18°04'E  ·  STOCKHOLM</text>
  <text x="968" y="34" text-anchor="end" class="mono" font-size="10.5" fill="${C.dim}">NRNWORLD.ONE</text>
</g>
<line x1="28" y1="48" x2="972" y2="48" stroke="url(#lineFade)" stroke-dasharray="944" class="draw" style="--len:944"/>
<g class="rise" style="animation-delay:0.15s">
  <text x="500" y="96" text-anchor="middle" class="it" font-size="24" fill="${C.blueHi}">I dream. I build. I share. — nRnWorld</text>
  <text x="500" y="122" text-anchor="middle" class="mono" font-size="11" fill="${C.muted}" letter-spacing="1.2">FREE TOOLS · BROWSER EXTENSIONS · ANDROID APPS · SECRETPROMPTS</text>
</g>
<g mask="url(#fadeM)">
  <g class="marquee">
    <text x="0" y="152" class="mono" font-size="10" fill="${C.blue}" fill-opacity="0.5" letter-spacing="2">FLASHVIDEODOWNLOADER · AUTOACCOUNTMAKER · PRIVATELINKSAVER · NOTEPIN · NEWNEWZ · PARKISTHLM · DONETOGETHER · SECRETPROMPTS · NRNWORLD.ONE · FLASHVIDEODOWNLOADER · AUTOACCOUNTMAKER · PRIVATELINKSAVER · NOTEPIN · NEWNEWZ · PARKISTHLM · DONETOGETHER · SECRETPROMPTS · NRNWORLD.ONE ·</text>
  </g>
</g>
${ticks}`,
  });
}
