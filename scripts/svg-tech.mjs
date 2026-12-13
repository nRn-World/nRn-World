// Crisp dark-carbon + baby-blue vector tech stack icon tiles (72x84)
import { C, esc, svgDoc } from './svg-core.mjs';

export function techIconSvg({ label, glyph }) {
  return svgDoc({
    w: 72,
    h: 84,
    title: label,
    body: `
<rect x="6" y="4" width="60" height="60" rx="14" fill="url(#bg)"/>
<rect x="6.5" y="4.5" width="59" height="59" rx="13.5" fill="none" stroke="${C.border}"/>
<rect x="12" y="10" width="48" height="48" rx="10" fill="rgba(137,207,240,0.06)"/>
<g transform="translate(22,20)" stroke="${C.blue}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
<text x="36" y="78" text-anchor="middle" class="mono" font-size="9.5" fill="${C.muted}">${esc(label)}</text>`,
  });
}

export const TECH_ITEMS = [
  { file: 'tech-ts.svg', label: 'TypeScript', url: 'https://www.typescriptlang.org/', glyph: '<rect x="1" y="1" width="26" height="26" rx="4" fill="rgba(137,207,240,0.14)"/><text x="14" y="19" text-anchor="middle" stroke="none" fill="#89CFF0" font-family="Segoe UI,sans-serif" font-size="13" font-weight="800">TS</text>' },
  { file: 'tech-js.svg', label: 'JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', glyph: '<rect x="1" y="1" width="26" height="26" rx="4" fill="rgba(137,207,240,0.14)"/><text x="14" y="19" text-anchor="middle" stroke="none" fill="#89CFF0" font-family="Segoe UI,sans-serif" font-size="13" font-weight="800">JS</text>' },
  { file: 'tech-react.svg', label: 'React', url: 'https://react.dev/', glyph: '<circle cx="14" cy="14" r="2.5" fill="#BAE6FD" stroke="none"/><ellipse cx="14" cy="14" rx="12" ry="4.8"/><ellipse cx="14" cy="14" rx="12" ry="4.8" transform="rotate(60 14 14)"/><ellipse cx="14" cy="14" rx="12" ry="4.8" transform="rotate(120 14 14)"/>' },
  { file: 'tech-vite.svg', label: 'Vite', url: 'https://vite.dev/', glyph: '<polygon points="15,2 5,16 13,16 11,26 23,12 15,12" fill="rgba(137,207,240,0.2)"/>' },
  { file: 'tech-tailwind.svg', label: 'Tailwind', url: 'https://tailwindcss.com/', glyph: '<path d="M4 12c1.8-3.6 4.5-5.4 8-5.4 4.2 0 4.8 3.2 7.2 3.8 1.6.4 3.1-.2 4.8-1.8-1.8 3.6-4.5 5.4-8 5.4-4.2 0-4.8-3.2-7.2-3.8-1.6-.4-3.1.2-4.8 1.8z"/><path d="M4 20c1.8-3.6 4.5-5.4 8-5.4 4.2 0 4.8 3.2 7.2 3.8 1.6.4 3.1-.2 4.8-1.8-1.8 3.6-4.5 5.4-8 5.4-4.2 0-4.8-3.2-7.2-3.8-1.6-.4-3.1.2-4.8 1.8z"/>' },
  { file: 'tech-html.svg', label: 'HTML5', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', glyph: '<path d="M4 3l2 19 8 3 8-3 2-19z"/><path d="M9 9h10l-.5 5H10l.5 4 3.5 1 3.5-1 .3-2"/>' },
  { file: 'tech-css.svg', label: 'CSS3', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS', glyph: '<path d="M4 3l2 19 8 3 8-3 2-19z"/><path d="M9 9h10l-1 5h-7m8 0l-.5 5-4.5 1.5L9.5 19"/>' },
  { file: 'tech-node.svg', label: 'Node.js', url: 'https://nodejs.org/', glyph: '<polygon points="14,2 24,8 24,20 14,26 4,20 4,8" fill="rgba(137,207,240,0.12)"/><path d="M10 18v-8l8 8v-8"/>' },
  { file: 'tech-csharp.svg', label: 'C# / .NET', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/', glyph: '<polygon points="14,2 25,8.5 25,19.5 14,26 3,19.5 3,8.5" fill="rgba(137,207,240,0.12)"/><text x="14" y="18" text-anchor="middle" stroke="none" fill="#BAE6FD" font-family="Segoe UI,sans-serif" font-size="11" font-weight="800">C#</text>' },
  { file: 'tech-kotlin.svg', label: 'Kotlin', url: 'https://kotlinlang.org/', glyph: '<polygon points="4,4 24,4 14,14 24,24 4,24" fill="rgba(137,207,240,0.18)"/>' },
  { file: 'tech-python.svg', label: 'Python', url: 'https://www.python.org/', glyph: '<path d="M9 10V6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-3"/><circle cx="12" cy="6.5" r="1" fill="#BAE6FD" stroke="none"/><circle cx="16" cy="21.5" r="1" fill="#BAE6FD" stroke="none"/>' },
  { file: 'tech-android.svg', label: 'Android', url: 'https://developer.android.com/', glyph: '<path d="M6 17a8 8 0 0 1 16 0z" fill="rgba(137,207,240,0.15)"/><line x1="9" y1="8" x2="7" y2="5"/><line x1="19" y1="8" x2="21" y2="5"/><circle cx="11" cy="13.5" r="1" fill="#BAE6FD" stroke="none"/><circle cx="17" cy="13.5" r="1" fill="#BAE6FD" stroke="none"/><line x1="6" y1="21" x2="22" y2="21"/>' },
  { file: 'tech-electron.svg', label: 'Electron', url: 'https://www.electronjs.org/', glyph: '<circle cx="14" cy="14" r="2.2" fill="#BAE6FD" stroke="none"/><circle cx="14" cy="14" r="11" stroke-dasharray="5 3"/><circle cx="25" cy="14" r="2" fill="#89CFF0" stroke="none"/>' },
  { file: 'tech-workers.svg', label: 'Workers', url: 'https://developers.cloudflare.com/workers/', glyph: '<path d="M7 20h14a5 5 0 0 0 1-9.9A7 7 0 0 0 8.5 9 4.5 4.5 0 0 0 7 20z" fill="rgba(137,207,240,0.14)"/>' },
  { file: 'tech-firebase.svg', label: 'Firebase', url: 'https://firebase.google.com/', glyph: '<path d="M6 22L10 5l4.5 8 4-5L22 22l-8 4z" fill="rgba(137,207,240,0.15)"/>' },
  { file: 'tech-docker.svg', label: 'Docker', url: 'https://www.docker.com/', glyph: '<rect x="5" y="11" width="4" height="4"/><rect x="10" y="11" width="4" height="4"/><rect x="15" y="11" width="4" height="4"/><rect x="10" y="6" width="4" height="4"/><path d="M3 17h21c-1 5-4.5 7-10.5 7S4 22 3 17z" fill="rgba(137,207,240,0.14)"/>' },
  { file: 'tech-git.svg', label: 'Git', url: 'https://git-scm.com/', glyph: '<circle cx="8" cy="7" r="2.5"/><circle cx="8" cy="21" r="2.5"/><circle cx="20" cy="12" r="2.5"/><line x1="8" y1="9.5" x2="8" y2="18.5"/><path d="M8 10c0 4 12 0 12 0"/>' },
  { file: 'tech-github.svg', label: 'GitHub', url: 'https://github.com/', glyph: '<path d="M14 3a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.6.8.5A11 11 0 0 0 14 3z" fill="rgba(137,207,240,0.15)"/>' },
];
