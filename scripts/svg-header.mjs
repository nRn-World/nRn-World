// Signature metallic baby-blue "nRn" orbital centerpiece banner (1000x440)
// Full Ferhat-style choreography: counter-rotating dial, clockwise starfield,
// expanding shockwave, monogram materialization, heartbeat glow & sequential pill spotlights
import { C, esc, svgDoc, frame } from './svg-core.mjs';

export function nrnHeaderBannerSvg() {
  const w = 1000;
  const h = 440;
  const cx = 746;
  const cy = 186;

  // Precision radial ticks around the orbital ring (60 ticks)
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const major = i % 5 === 0;
    const r1 = major ? 132 : 137;
    const r2 = 144;
    const x1 = (cx + Math.cos(a) * r1).toFixed(1);
    const y1 = (cy + Math.sin(a) * r1).toFixed(1);
    const x2 = (cx + Math.cos(a) * r2).toFixed(1);
    const y2 = (cy + Math.sin(a) * r2).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.blue}" stroke-opacity="${major ? 0.58 : 0.24}" stroke-width="${major ? 1.2 : 0.8}"/>`;
  }).join('');

  // Rotating & twinkling baby-blue stardust field inside the emblem
  const stars = [
    [662, 92, 1.8], [696, 78, 1.3], [794, 84, 1.7], [838, 114, 1.5],
    [634, 152, 1.5], [856, 168, 1.8], [654, 244, 1.6], [834, 256, 1.5],
    [716, 286, 1.3], [778, 294, 1.9], [682, 126, 1.2], [812, 140, 1.3],
    [704, 248, 1.2], [802, 234, 1.4], [748, 66, 1.6], [648, 206, 1.3],
    [734, 108, 1.1], [770, 266, 1.2], [824, 206, 1.5], [670, 178, 1.3],
  ].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? C.blueHi : C.blue}" class="twinkle" style="animation-delay:${(i * 0.21).toFixed(2)}s"/>`).join('');

  // 7 floating orbiting product pills with sequential spotlight cycle (14s loop)
  const pillData = [
    { x: 562, y: 62, w: 132, t: 'SecretPrompts' },
    { x: 768, y: 62, w: 120, t: 'NewNewz' },
    { x: 846, y: 152, w: 126, t: 'ParkiSthlm' },
    { x: 774, y: 264, w: 132, t: 'DoneTogether' },
    { x: 706, y: 304, w: 134, t: 'FlashVideoDL' },
    { x: 556, y: 274, w: 146, t: 'PrivateLinkSaver' },
    { x: 534, y: 196, w: 118, t: 'NotePin' },
  ];

  const pillCss = pillData.map((_, i) => {
    const a = +(i * (100 / 7)).toFixed(1);
    const b = +(a + 3).toFixed(1);
    const c = +(a + 12).toFixed(1);
    const d = +(a + 15).toFixed(1);
    return `.spot${i} { animation: spot${i} 14s ease-in-out infinite; }
    @keyframes spot${i} { 0%,${a}% { opacity: 0; } ${b}%,${c}% { opacity: 1; } ${d}%,100% { opacity: 0; } }`;
  }).join('\n');

  const pills = pillData.map((p, i) => `
  <g class="rise" style="animation-delay:${(0.45 + i * 0.08).toFixed(2)}s">
    <rect x="${p.x}" y="${p.y}" width="${p.w}" height="24" rx="12" fill="#060a12" fill-opacity="0.92" stroke="${C.borderHi}"/>
    <rect x="${p.x}" y="${p.y}" width="${p.w}" height="24" rx="12" fill="rgba(137,207,240,0.12)" stroke="${C.blueHi}" stroke-width="1.2" class="spot${i}"/>
    <circle cx="${p.x + 13}" cy="${p.y + 12}" r="3" fill="${C.blue}" class="breathe" style="animation-delay:${(i * 0.4).toFixed(1)}s"/>
    <text x="${p.x + 24}" y="${p.y + 15.5}" class="mono" font-size="10" fill="${C.text}">${p.t}</text>
  </g>`).join('');

  const metrics = [
    { val: '36', l1: 'public repos', l2: 'on GitHub' },
    { val: '5', l1: 'extensions', l2: 'Chrome & FF' },
    { val: '2', l1: 'Play apps', l2: 'live on Android' },
    { val: '56+', l1: 'AI prompts', l2: 'growing daily' },
    { val: '9,200+', l1: 'parkings', l2: 'in Stockholm' },
  ];

  return svgDoc({
    w, h,
    title: 'nRnWorld — I dream. I build. I share. Stockholm, Sweden.',
    defs: `
    <linearGradient id="nrnMetal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="35%" stop-color="#89CFF0"/>
      <stop offset="70%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <radialGradient id="emblemGlow" cx="${cx}" cy="${cy}" r="185" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${C.blue}" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="${C.blue}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
    </radialGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>`,
    extraCss: `
    .spinCCW { transform-origin: ${cx}px ${cy}px; animation: spinCCW 48s linear infinite; }
    @keyframes spinCCW { to { transform: rotate(-360deg); } }
    .spinCW { transform-origin: ${cx}px ${cy}px; animation: spinCW 64s linear infinite; }
    @keyframes spinCW { to { transform: rotate(360deg); } }
    .nabiz { transform-origin: ${cx}px ${cy}px; animation: nabiz 4.4s ease-in-out infinite; }
    @keyframes nabiz { 0%,100% { opacity: .75; transform: scale(1); } 50% { opacity: 1; transform: scale(1.045); } }
    .guc { transform-origin: ${cx}px ${cy}px; animation: guc 1.2s cubic-bezier(.16,1,.3,1) backwards; }
    @keyframes guc { from { opacity: 0; transform: scale(.92) rotate(-6deg); } }
    .sok { transform-origin: ${cx}px ${cy}px; animation: sok 5.2s ease-out infinite; }
    @keyframes sok { 0% { opacity: .55; transform: scale(.7); } 100% { opacity: 0; transform: scale(1.42); } }
    ${pillCss}`,
    body: `${frame(w, h, 16)}
<circle cx="${cx}" cy="${cy}" r="185" fill="url(#emblemGlow)" class="nabiz"/>

<!-- Left Editorial Hero Column -->
<g class="rise" style="animation-delay:0.05s">
  <rect x="34" y="34" width="272" height="24" rx="12" fill="rgba(137,207,240,0.08)" stroke="${C.borderHi}"/>
  <circle cx="48" cy="46" r="3" fill="${C.blue}" class="breathe"/>
  <text x="58" y="49.5" class="mono" font-size="9.5" fill="${C.blueHi}" letter-spacing="1.2">nRn  ·  STOCKHOLM, SE  ·  FREE TOOLS</text>
</g>

<g class="rise" style="animation-delay:0.15s">
  <text x="34" y="122" class="serif" font-size="60" fill="${C.text}" letter-spacing="-0.5">nRnWorld</text>
</g>
<g class="rise" style="animation-delay:0.25s">
  <text x="34" y="158" class="it" font-size="22" fill="${C.blue}">I dream. I build. I share.</text>
</g>

<g class="rise" style="animation-delay:0.35s">
  <text x="34" y="198" class="sans" font-size="14" fill="${C.muted}">Free browser extensions, Android apps, websites and</text>
  <text x="34" y="219" class="sans" font-size="14" fill="${C.muted}">AI prompt galleries built independently in Stockholm.</text>
  <text x="34" y="240" class="sans" font-size="14" fill="${C.muted}">Clean interfaces, local-first privacy, zero fluff.</text>
</g>

<!-- Status Indicator Pill -->
<g class="rise" style="animation-delay:0.45s">
  <rect x="34" y="272" width="332" height="30" rx="8" fill="#060a12" stroke="${C.border}"/>
  <circle cx="50" cy="287" r="3.5" fill="${C.blue}" class="breathe"/>
  <text x="62" y="291" class="mono" font-size="10.5" fill="${C.blue}" font-weight="700">ACTIVE</text>
  <line x1="116" y1="279" x2="116" y2="295" stroke="${C.border}"/>
  <text x="128" y="291" class="mono" font-size="10.5" fill="${C.text}">nrnworld.one · SecretPrompts (56+)</text>
</g>

<!-- Right Metallic Baby-Blue nRn Orbital Emblem -->
<circle cx="${cx}" cy="${cy}" r="112" fill="none" stroke="${C.blue}" stroke-width="1.2" class="sok"/>
<circle cx="${cx}" cy="${cy}" r="112" fill="none" stroke="${C.blueHi}" stroke-width="0.9" class="sok" style="animation-delay:2.6s"/>
<circle cx="${cx}" cy="${cy}" r="144" fill="none" stroke="${C.blue}" stroke-opacity="0.22"/>
<circle cx="${cx}" cy="${cy}" r="118" fill="none" stroke="${C.blue}" stroke-opacity="0.2" stroke-dasharray="4 6" class="flow"/>
<circle cx="${cx}" cy="${cy}" r="94" fill="none" stroke="${C.blueHi}" stroke-opacity="0.14" stroke-dasharray="2 8" class="flow-r"/>
<ellipse cx="${cx}" cy="${cy}" rx="172" ry="62" fill="none" stroke="${C.blue}" stroke-opacity="0.25" transform="rotate(-14 ${cx} ${cy})"/>
<ellipse cx="${cx}" cy="${cy}" rx="158" ry="44" fill="none" stroke="${C.blueHi}" stroke-opacity="0.18" transform="rotate(18 ${cx} ${cy})"/>

<g class="spinCCW">${ticks}
  <polygon points="${cx},${cy - 154} ${cx - 5},${cy - 143} ${cx + 5},${cy - 143}" fill="${C.blueHi}"/>
</g>
<g class="spinCW">${stars}</g>

<!-- Metallic Baby-Blue "nRn" Monogram -->
<g class="guc">
  <g filter="url(#softGlow)">
    <text x="${cx}" y="${cy + 30}" text-anchor="middle" font-family="${C.sans}" font-size="94" font-weight="900" letter-spacing="-4" fill="url(#nrnMetal)" stroke="#E0F2FE" stroke-opacity="0.48" stroke-width="1">nRn</text>
  </g>
  <g stroke="#040405" stroke-opacity="0.45" stroke-width="1.2" fill="none">
    <path d="M674 166 L690 152 L712 162 M744 148 L762 172 L746 196 M796 164 L816 154 L824 186"/>
  </g>
  <g fill="#E0F2FE">
    <circle cx="690" cy="152" r="2.2" class="twinkle"/>
    <circle cx="762" cy="172" r="2.2" class="twinkle" style="animation-delay:0.8s"/>
    <circle cx="816" cy="154" r="2.2" class="twinkle" style="animation-delay:1.6s"/>
  </g>
</g>

${pills}

<!-- Bottom Integrated 5-Metric Strip -->
<line x1="24" y1="354" x2="976" y2="354" stroke="${C.border}" stroke-dasharray="952" class="draw" style="--len:952;animation-delay:0.3s"/>
${metrics.map((m, i) => {
      const x = 34 + i * 192;
      const dx = m.val.length > 4 ? 86 : m.val.length > 2 ? 48 : m.val.length > 1 ? 38 : 24;
      const sep = i > 0 ? `<line x1="${x - 16}" y1="370" x2="${x - 16}" y2="418" stroke="${C.border}"/>` : '';
      return `${sep}
<g class="rise" style="animation-delay:${(0.5 + i * 0.08).toFixed(2)}s">
  <text x="${x}" y="405" class="serif" font-size="29" fill="${C.text}">${esc(m.val)}</text>
  <text x="${x + dx}" y="392" class="mono" font-size="10" fill="${C.blue}">${esc(m.l1)}</text>
  <text x="${x + dx}" y="408" class="sans" font-size="10.5" fill="${C.dim}">${esc(m.l2)}</text>
</g>`;
    }).join('')}`,
  });
}
