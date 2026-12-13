// Animated baby-blue dot-matrix map card: Stockholm <-> Diyarbakir (1000x540)
// Strict user rule: NO flags and NO country names — only dotted maps with Stockholm & Diyarbakir
import { C, svgDoc, frame } from './svg-core.mjs';

// Stylized accurate geographic outline of left region (Stockholm east-central coast)
const LEFT_MAP_PATH = [
  'M228 164 L244 156 L260 160 L272 176 L266 198 L280 218 L272 240',
  'L256 264 L250 288 L266 308 L262 332 L274 352 L272 372 L258 394',
  'L246 420 L248 450 L236 476 L216 492 L192 500 L176 494 L168 476',
  'L174 452 L162 430 L158 404 L166 378 L156 350 L166 322 L162 292',
  'L174 264 L182 234 L196 206 L210 182 Z',
].join(' ');

// Small offshore island (Gotland) for authentic silhouette
const ISLAND_PATH = 'M284 414 L292 406 L296 422 L288 440 L280 434 Z';

// Stylized accurate geographic outline of right region (Anatolia / Mesopotamia -> Diyarbakir SE)
const RIGHT_MAP_PATH = [
  'M452 276 L478 266 L504 274 L526 268 L556 264 L594 252 L636 250',
  'L678 266 L726 274 L772 266 L816 254 L858 248 L898 256 L922 278',
  'L916 306 L932 336 L926 368 L912 396 L888 416 L848 424 L802 426',
  'L756 422 L716 436 L686 456 L662 442 L624 446 L584 452 L548 440',
  'L512 446 L480 434 L462 408 L458 378 L448 352 L456 324 L444 298 Z',
].join(' ');

function cornerBracket(x, y, dx, dy, delay) {
  const sx = dx < 0 ? 12 : -12;
  const sy = dy < 0 ? 12 : -12;
  return `<path d="M${x + sx} ${y} H${x} V${y + sy}" fill="none" stroke="${C.blue}" stroke-opacity="0.55" stroke-width="1.2" class="kose" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s"/>`;
}

export function mapCardSvg() {
  const w = 1000;
  const h = 540;
  const sthlm = { x: 262, y: 368 };
  const diyar = { x: 804, y: 382 };
  const arcD = `M ${sthlm.x} ${sthlm.y} Q 536 132 ${diyar.x} ${diyar.y}`;

  return svgDoc({
    w, h,
    title: 'Diyarbakir and Stockholm — 2,812 km connected',
    defs: `
    <pattern id="mapDots" width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.25" fill="${C.blue}" fill-opacity="0.46"/>
    </pattern>
    <radialGradient id="mapGlowL" cx="${sthlm.x}" cy="${sthlm.y}" r="180" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${C.blue}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="mapGlowR" cx="${diyar.x}" cy="${diyar.y}" r="220" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${C.blue}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${C.blue}" stop-opacity="0"/>
    </radialGradient>
    <filter id="arcBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>`,
    body: `${frame(w, h, 16)}
<circle cx="${sthlm.x}" cy="${sthlm.y}" r="180" fill="url(#mapGlowL)"/>
<circle cx="${diyar.x}" cy="${diyar.y}" r="220" fill="url(#mapGlowR)"/>

<!-- Header Kicker & Editorial Titles -->
<g class="fade" style="animation-delay:0.05s">
  <circle cx="34" cy="34" r="3" fill="${C.blue}" class="breathe"/>
  <text x="48" y="38" class="mono" font-size="11" fill="${C.blue}" letter-spacing="1.6">142°  ·  59°19'N 18°04'E  →  37°55'N 40°14'E</text>
</g>
<g class="rise" style="animation-delay:0.15s">
  <text x="28" y="88" class="serif" font-size="40" fill="${C.text}">From Diyarbakır to Stockholm</text>
</g>
<g class="rise" style="animation-delay:0.25s">
  <text x="28" y="118" class="it" font-size="18.5" fill="${C.blue}">Roots in the south, building in the north — 2,812 km connected by code.</text>
</g>

<!-- Registration Corners around Left Map -->
${cornerBracket(126, 146, -12, -12, 0.3)}
${cornerBracket(316, 146, 12, -12, 0.35)}
${cornerBracket(126, 512, -12, 12, 0.4)}
${cornerBracket(316, 512, 12, 12, 0.45)}

<!-- Registration Corners around Right Map -->
${cornerBracket(426, 224, -12, -12, 0.35)}
${cornerBracket(952, 224, 12, -12, 0.4)}
${cornerBracket(426, 480, -12, 12, 0.45)}
${cornerBracket(952, 480, 12, 12, 0.5)}

<!-- Left Dot-Matrix Map Silhouette -->
<g class="fade" style="animation-delay:0.35s">
  <path d="${LEFT_MAP_PATH}" fill="url(#mapDots)"/>
  <path d="${ISLAND_PATH}" fill="url(#mapDots)"/>
</g>
<path d="${LEFT_MAP_PATH}" fill="none" stroke="${C.blue}" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="1400" class="draw" style="--len:1400;animation-delay:0.25s"/>
<path d="${ISLAND_PATH}" fill="none" stroke="${C.blue}" stroke-opacity="0.6" stroke-width="1.1"/>

<!-- Right Dot-Matrix Map Silhouette -->
<g class="fade" style="animation-delay:0.45s">
  <path d="${RIGHT_MAP_PATH}" fill="url(#mapDots)"/>
</g>
<path d="${RIGHT_MAP_PATH}" fill="none" stroke="${C.blue}" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="1800" class="draw" style="--len:1800;animation-delay:0.35s"/>

<!-- Luminous Connecting Arc + Animated Traveling Light Comets -->
<path id="flightArc" d="${arcD}" fill="none" stroke="${C.blue}" stroke-opacity="0.22" stroke-width="4" filter="url(#arcBlur)"/>
<path d="${arcD}" fill="none" stroke="${C.blue}" stroke-opacity="0.82" stroke-width="1.5" stroke-dasharray="760" class="draw" style="--len:760;animation-delay:0.7s"/>
<path d="${arcD}" fill="none" stroke="${C.blueHi}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="6 18" class="flow"/>

<!-- Comet 1: Stockholm -> Diyarbakir -->
<g opacity="0">
  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="3.6s" begin="1.4s" repeatCount="indefinite"/>
  <animateMotion dur="3.6s" begin="1.4s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".37 0 .63 1">
    <mpath href="#flightArc" xlink:href="#flightArc"/>
  </animateMotion>
  <rect x="-18" y="-1.2" width="18" height="2.4" rx="1.2" fill="${C.blueHi}" opacity="0.45"/>
  <circle r="7.5" fill="${C.blue}" opacity="0.22"/>
  <circle r="3" fill="${C.blueHi}"/>
</g>

<!-- Comet 2 (Staggered return pulse): Diyarbakir -> Stockholm -->
<g opacity="0">
  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="3.6s" begin="3.2s" repeatCount="indefinite"/>
  <animateMotion dur="3.6s" begin="3.2s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyPoints="1;0" keyTimes="0;1" keySplines=".37 0 .63 1">
    <mpath href="#flightArc" xlink:href="#flightArc"/>
  </animateMotion>
  <rect x="-14" y="-1" width="14" height="2" rx="1" fill="${C.blue}" opacity="0.4"/>
  <circle r="5.5" fill="${C.blue}" opacity="0.18"/>
  <circle r="2.3" fill="${C.blueHi}"/>
</g>

<!-- Apex Distance Badge -->
<g class="fade" style="animation-delay:1.2s">
  <rect x="466" y="198" width="138" height="26" rx="13" fill="#060c16" stroke="${C.borderHi}"/>
  <text x="535" y="215" text-anchor="middle" class="mono" font-size="11.5" fill="${C.blueHi}" letter-spacing="0.4">2,812 km · 142°</text>
</g>

<!-- City Pin: Stockholm -->
<g class="rise" style="animation-delay:0.85s">
  <circle cx="${sthlm.x}" cy="${sthlm.y}" r="8" fill="none" stroke="${C.blueHi}" stroke-width="1.3" class="ripple"/>
  <circle cx="${sthlm.x}" cy="${sthlm.y}" r="4.8" fill="${C.blueHi}"/>
  <rect x="130" y="${sthlm.y - 12}" width="122" height="24" rx="12" fill="#040810" fill-opacity="0.92" stroke="${C.blue}" stroke-opacity="0.8"/>
  <text x="191" y="${sthlm.y + 4}" text-anchor="middle" class="mono" font-size="11" fill="${C.blueHi}">Stockholm · nRn</text>
</g>

<!-- City Pin: Diyarbakir -->
<g class="rise" style="animation-delay:1.05s">
  <circle cx="${diyar.x}" cy="${diyar.y}" r="8" fill="none" stroke="${C.blueHi}" stroke-width="1.3" class="ripple" style="animation-delay:1.1s"/>
  <circle cx="${diyar.x}" cy="${diyar.y}" r="4.8" fill="${C.blueHi}"/>
  <rect x="${diyar.x + 12}" y="${diyar.y - 12}" width="92" height="24" rx="12" fill="#040810" fill-opacity="0.92" stroke="${C.blue}" stroke-opacity="0.8"/>
  <text x="${diyar.x + 58}" y="${diyar.y + 4}" text-anchor="middle" class="mono" font-size="11" fill="${C.blueHi}">Diyarbakır</text>
</g>`,
  });
}
