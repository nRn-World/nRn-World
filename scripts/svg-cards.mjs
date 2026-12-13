// Editorial card shells & About terminal card (with staggered Ferhat-style motion)
import { C, esc, svgDoc, frame } from './svg-core.mjs';

export function tallProjectCard({ code, kind, status = 'LIVE', title, italic, line1, line2, tags, mockup }) {
  const w = 500;
  const h = 416;
  return svgDoc({
    w, h, title: `${title} — ${italic}`,
    body: `${frame(w, h, 16, 'glowR')}
<!-- Mini-UI Stage -->
<rect x="18" y="18" width="464" height="196" rx="12" fill="${C.panel}" stroke="${C.border}"/>
<g class="fade" style="animation-delay:0.1s">${mockup}</g>
<!-- Meta Row -->
<g class="fade" style="animation-delay:0.18s">
  <circle cx="28" cy="240" r="2.6" fill="${C.blue}" class="breathe"/>
  <text x="39" y="244" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.3">${esc(code)}  ·  ${esc(kind.toUpperCase())}</text>
  <rect x="414" y="229" width="68" height="22" rx="11" fill="rgba(137,207,240,0.12)" stroke="${C.blue}" stroke-opacity="0.65"/>
  <circle cx="429" cy="240" r="3" fill="${C.blue}" class="breathe"/>
  <text x="439" y="243.5" class="mono" font-size="9.5" font-weight="700" fill="${C.blueHi}">${esc(status)}</text>
</g>
<!-- Editorial Copy -->
<g class="rise" style="animation-delay:0.24s">
  <text x="22" y="284" class="serif" font-size="29" fill="${C.text}">${esc(title)}</text>
  <text x="22" y="308" class="it" font-size="14.5" fill="${C.blue}">${esc(italic)}</text>
</g>
<g class="rise" style="animation-delay:0.32s">
  <text x="22" y="338" class="sans" font-size="12.5" fill="${C.muted}">${esc(line1)}</text>
  <text x="22" y="357" class="sans" font-size="12.5" fill="${C.muted}">${esc(line2)}</text>
</g>
<!-- Bottom Tag Pills -->
<g class="rise" style="animation-delay:0.4s">
${tags.map((t, i) => {
      const tx = 22 + i * 116;
      return `<rect x="${tx}" y="376" width="108" height="22" rx="6" fill="${C.panel2}" stroke="${C.border}"/>
<text x="${tx + 54}" y="390.5" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blueHi}">${esc(t)}</text>`;
    }).join('')}
</g>`,
  });
}

export function wideFeatureCard({ code, kind, status = 'LIVE', title, italic, line1, line2, line3 = '', tags, mockup }) {
  const w = 1000;
  const h = 324;
  return svgDoc({
    w, h, title: `${title} — ${italic}`,
    body: `${frame(w, h, 16, 'glowR')}
<!-- Left Animated Mini-UI Stage -->
<rect x="20" y="20" width="468" height="284" rx="12" fill="${C.panel}" stroke="${C.border}"/>
<g class="fade" style="animation-delay:0.1s">${mockup}</g>
<!-- Right Editorial Column -->
<g class="fade" style="animation-delay:0.16s">
  <circle cx="518" cy="40" r="2.8" fill="${C.blue}" class="breathe"/>
  <text x="530" y="44" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.4">${esc(code)}  ·  ${esc(kind.toUpperCase())}</text>
  <rect x="904" y="28" width="74" height="24" rx="12" fill="rgba(137,207,240,0.12)" stroke="${C.blue}" stroke-opacity="0.7"/>
  <circle cx="920" cy="40" r="3.2" fill="${C.blue}" class="breathe"/>
  <text x="931" y="43.5" class="mono" font-size="10" font-weight="700" fill="${C.blueHi}">${esc(status)}</text>
</g>
<line x1="514" y1="60" x2="978" y2="60" stroke="${C.border}" stroke-dasharray="464" class="draw" style="--len:464;animation-delay:0.18s"/>
<g class="rise" style="animation-delay:0.24s">
  <text x="514" y="106" class="serif" font-size="36" fill="${C.text}">${esc(title)}</text>
  <text x="514" y="134" class="it" font-size="15.5" fill="${C.blue}">${esc(italic)}</text>
</g>
<g class="rise" style="animation-delay:0.34s">
  <text x="514" y="172" class="sans" font-size="13.5" fill="${C.muted}">${esc(line1)}</text>
  <text x="514" y="193" class="sans" font-size="13.5" fill="${C.muted}">${esc(line2)}</text>
  ${line3 ? `<text x="514" y="214" class="sans" font-size="13.5" fill="${C.muted}">${esc(line3)}</text>` : ''}
</g>
<g class="rise" style="animation-delay:0.42s">
${tags.map((t, i) => {
      const tx = 514 + i * 116;
      return `<rect x="${tx}" y="256" width="108" height="26" rx="7" fill="${C.panel2}" stroke="${C.border}"/>
<text x="${tx + 54}" y="273" text-anchor="middle" class="mono" font-size="10" fill="${C.blueHi}">${esc(t)}</text>`;
    }).join('')}
</g>`,
  });
}

export function aboutEditorialCard() {
  const w = 1000;
  const h = 396;
  return svgDoc({
    w, h, title: 'About nRnWorld — Stockholm, Sweden',
    extraCss: `
    .orbRot { transform-origin: 184px 166px; animation: orbRot 22s linear infinite; }
    @keyframes orbRot { to { transform: rotate(360deg); } }
    .scanLine { animation: scanLine 5.5s ease-in-out infinite; }
    @keyframes scanLine { 0%,100% { transform: translateY(0px); opacity: 0.12; } 50% { transform: translateY(250px); opacity: 0.5; } }`,
    body: `${frame(w, h, 16)}
<!-- Left Identity Visual Panel -->
<rect x="24" y="24" width="320" height="348" rx="12" fill="${C.panel}" stroke="${C.border}"/>
<rect x="36" y="74" width="296" height="1.5" fill="${C.blue}" opacity="0.22" class="scanLine"/>
<text x="44" y="54" class="mono" font-size="10" fill="${C.blue}" letter-spacing="1.6">NRNWORLD · PROFILE</text>
<line x1="44" y1="68" x2="324" y2="68" stroke="${C.border}" stroke-dasharray="280" class="draw" style="--len:280"/>
<!-- Animated Geometric Orbit Emblem -->
<circle cx="184" cy="166" r="64" fill="none" stroke="${C.blue}" stroke-opacity="0.2" stroke-dasharray="4 4" class="flow"/>
<circle cx="184" cy="166" r="44" fill="none" stroke="${C.blue}" stroke-opacity="0.38" stroke-dasharray="2 6" class="flow-r"/>
<circle cx="184" cy="166" r="24" fill="rgba(137,207,240,0.12)" stroke="${C.blue}" stroke-width="1.4"/>
<circle cx="184" cy="166" r="24" fill="none" stroke="${C.blueHi}" stroke-width="1" class="ripple"/>
<text x="184" y="172" text-anchor="middle" class="serif" font-size="16" fill="${C.blueHi}">nRn</text>
<g class="orbRot">
  <circle cx="248" cy="166" r="4" fill="${C.blue}" class="breathe"/>
  <circle cx="140" cy="122" r="3.2" fill="${C.blueHi}" class="twinkle"/>
  <circle cx="146" cy="214" r="3.2" fill="${C.blueMid}"/>
</g>
<g class="rise" style="animation-delay:0.2s">
  <text x="184" y="264" text-anchor="middle" class="serif" font-size="22" fill="${C.text}">nRnWorld</text>
  <text x="184" y="286" text-anchor="middle" class="it" font-size="14" fill="${C.blue}">I dream. I build. I share.</text>
</g>
<line x1="64" y1="306" x2="304" y2="306" stroke="${C.border}"/>
<text x="184" y="330" text-anchor="middle" class="mono" font-size="10.5" fill="${C.muted}">STOCKHOLM, SWEDEN</text>
<text x="184" y="348" text-anchor="middle" class="mono" font-size="10" fill="${C.dim}">59°19'N · 18°04'E</text>

<!-- Right Terminal Window -->
<rect x="364" y="24" width="612" height="348" rx="12" fill="#05070c" stroke="${C.border}"/>
<rect x="364" y="24" width="612" height="34" rx="12" fill="#0a101b"/>
<rect x="364" y="46" width="612" height="12" fill="#0a101b"/>
<line x1="364" y1="58" x2="976" y2="58" stroke="${C.border}"/>
<circle cx="386" cy="41" r="4.5" fill="#1c2b3a"/>
<circle cx="402" cy="41" r="4.5" fill="#2c4660"/>
<circle cx="418" cy="41" r="4.5" fill="${C.blue}" class="breathe"/>
<text x="670" y="45" text-anchor="middle" class="mono" font-size="11" fill="${C.muted}">nrnworld@stockholm  —  zsh</text>

<g class="rise" style="animation-delay:0.15s">
  <text x="388" y="90" class="mono" font-size="12" fill="${C.blue}">$ whoami</text>
  <text x="388" y="110" class="mono" font-size="12" fill="${C.text}">nRnWorld — indie builder creating free software from Stockholm, Sweden</text>
</g>
<g class="rise" style="animation-delay:0.28s">
  <text x="388" y="142" class="mono" font-size="12" fill="${C.blue}">$ cat motto.txt</text>
  <text x="388" y="162" class="mono" font-size="12" fill="${C.blueHi}">I dream. I build. I share.</text>
</g>
<g class="rise" style="animation-delay:0.4s">
  <text x="388" y="194" class="mono" font-size="12" fill="${C.blue}">$ ls -1 ~/products</text>
  <text x="388" y="214" class="mono" font-size="12" fill="${C.text}">browser-extensions/   (5 live on Chrome Web Store &amp; Firefox AMO)</text>
  <text x="388" y="233" class="mono" font-size="12" fill="${C.text}">google-play-apps/     (ParkiSthlm · DoneTogether)</text>
  <text x="388" y="252" class="mono" font-size="12" fill="${C.text}">nrnworld.one/         (Project Hub + SecretPrompts · 56+ AI prompts)</text>
</g>
<g class="rise" style="animation-delay:0.52s">
  <text x="388" y="284" class="mono" font-size="12" fill="${C.blue}">$ cat stack.txt</text>
  <text x="388" y="304" class="mono" font-size="12" fill="${C.muted}">TypeScript · JavaScript · React · Vite · C# · Kotlin · Python · Workers</text>
</g>
<text x="388" y="338" class="mono" font-size="12" fill="${C.blue}">$ _</text>
<rect x="404" y="326" width="8" height="15" fill="${C.blue}" class="blink"/>`,
  });
}

export function hubMiniCardSvg({ title, sub, iconDataUri, highlight = false }) {
  const w = 324;
  const h = 152;
  const id = title.replace(/[^a-z0-9]/gi, '').toLowerCase();
  return svgDoc({
    w, h, title: `${title} — ${sub}`,
    body: `${frame(w, h, 14, 'glowR')}
${highlight ? `<rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="13.25" fill="none" stroke="${C.blue}" stroke-opacity="0.78" stroke-width="1.4"/>` : ''}
<rect x="14" y="14" width="296" height="74" rx="9" fill="rgba(137,207,240,0.07)" stroke="${C.border}"/>
<clipPath id="hc_${id}"><rect x="136" y="25" width="52" height="52" rx="11"/></clipPath>
<image href="${iconDataUri}" x="136" y="25" width="52" height="52" preserveAspectRatio="xMidYMid meet" clip-path="url(#hc_${id})"/>
<text x="16" y="114" class="sans" font-size="14" font-weight="600" fill="${C.text}">${esc(title)}</text>
<text x="308" y="114" text-anchor="end" class="mono" font-size="11" fill="${C.blueHi}">↗</text>
<text x="16" y="134" class="mono" font-size="10" fill="${C.blue}" letter-spacing="0.6">${esc(sub)}</text>`,
  });
}

export function nrnworldBannerSvg() {
  const w = 1000;
  const h = 224;
  const tags = ['nrnworld.one', '56+ Prompts', 'Example Images', 'Growing Daily'];
  return svgDoc({
    w, h, title: 'nrnworld.one & SecretPrompts — 56 AI prompts with example images, growing daily',
    body: `${frame(w, h, 16, 'glowR')}
<circle cx="34" cy="34" r="2.8" fill="${C.blue}" class="breathe"/>
<text x="48" y="38" class="mono" font-size="10.5" fill="${C.blue}" letter-spacing="1.4">02 · 01  ·  OFFICIAL HUB &amp; PROMPT GALLERY</text>
<rect x="802" y="22" width="96" height="24" rx="12" fill="rgba(137,207,240,0.08)" stroke="${C.borderHi}"/>
<text x="850" y="37.5" text-anchor="middle" class="mono" font-size="9.5" fill="${C.blueHi}">56+ PROMPTS</text>
<rect x="906" y="22" width="72" height="24" rx="12" fill="rgba(137,207,240,0.12)" stroke="${C.blue}" stroke-opacity="0.7"/>
<circle cx="921" cy="34" r="3" fill="${C.blue}" class="breathe"/>
<text x="932" y="37.5" class="mono" font-size="9.5" font-weight="700" fill="${C.blueHi}">LIVE</text>
<line x1="28" y1="54" x2="972" y2="54" stroke="${C.border}"/>
<text x="28" y="100" class="serif" font-size="36" fill="${C.text}">nrnworld.one</text>
<text x="276" y="99" class="it" font-size="18" fill="${C.blue}">SecretPrompts — 56 AI prompts with example images, growing daily.</text>
<text x="28" y="134" class="sans" font-size="13.5" fill="${C.muted}">The central hub for all nRnWorld browser extensions, Android apps and free tools — featuring SecretPrompts with real example images.</text>
${tags.map((t, i) => {
      const tx = 28 + i * 124;
      return `<rect x="${tx}" y="164" width="114" height="28" rx="7" fill="${C.panel2}" stroke="${C.border}"/>
<text x="${tx + 57}" y="182" text-anchor="middle" class="mono" font-size="10" fill="${C.blueHi}">${esc(t)}</text>`;
    }).join('')}
<text x="972" y="182" text-anchor="end" class="mono" font-size="10.5" fill="${C.blueHi}">VISIT NRNWORLD.ONE ↗</text>`,
  });
}
