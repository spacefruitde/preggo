// Eigene Zeichnungen für den Größenvergleich. viewBox 0 0 100 100, die längste Seite des Objekts reicht von ca. 5 bis 95.
// So kann die App das Objekt in Originalgröße zeigen: 90 Einheiten = Länge des Babys.
const g = (id, stops, rad = true, extra = '') => rad
  ? `<radialGradient id="${id}" cx="35%" cy="30%" r="75%" ${extra}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`
  : `<linearGradient id="${id}" ${extra || 'x1="0" y1="0" x2="0" y2="1"'}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const svg = (defs, body) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;

export const FRUIT_ART = {
  'Mohnsamen': svg(g('mo', [[0, '#8e97a8'], [.6, '#4d5566'], [1, '#2c313c']]),
    `<path d="M10 50c0-22 18-38 42-38 22 0 38 14 38 32 0 12-6 18-14 20-7 2-11 8-14 15-5 11-14 13-24 11C20 86 10 70 10 50z" fill="url(#mo)"/>
     <clipPath id="moc"><path d="M10 50c0-22 18-38 42-38 22 0 38 14 38 32 0 12-6 18-14 20-7 2-11 8-14 15-5 11-14 13-24 11C20 86 10 70 10 50z"/></clipPath>
     <g clip-path="url(#moc)" fill="none" stroke="#262a33" stroke-width="1.3" opacity=".5">${Array.from({ length: 9 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<circle cx="${8 + c * 10 + (r % 2) * 5}" cy="${10 + r * 9}" r="4.6"/>`).join('')).join('')}</g>
     <ellipse cx="36" cy="28" rx="10" ry="5" fill="#fff" opacity=".25"/>`),
  'Sesamkorn': svg(g('se', [[0, '#fbf1dc'], [.7, '#e9d3a6'], [1, '#c9ab72']]),
    `<path d="M50 6C66 12 80 34 80 58c0 22-13 36-30 36S20 80 20 58C20 34 34 12 50 6z" fill="url(#se)" transform="rotate(-25 50 50)"/>
     <path d="M50 14c6 20 6 50 0 74" fill="none" stroke="#c9ab72" stroke-width="2" opacity=".6" transform="rotate(-25 50 50)"/>`),
  'Linse': svg(g('li', [[0, '#d9c07a'], [.65, '#9c8a3e'], [1, '#6e6028']]),
    `<ellipse cx="50" cy="52" rx="45" ry="40" fill="#5f5222"/><ellipse cx="50" cy="48" rx="44" ry="39" fill="url(#li)"/>
     <ellipse cx="38" cy="36" rx="16" ry="9" fill="#fff" opacity=".22"/>`),
  'Heidelbeere': svg(g('hb', [[0, '#7d8ec9'], [.55, '#3c4a8c'], [1, '#1f2756']]),
    `<circle cx="50" cy="52" r="44" fill="url(#hb)"/><circle cx="50" cy="52" r="44" fill="#b9c3e6" opacity=".18"/>
     <path d="M50 14l4 8 9-1-6 7 4 8-11-4-11 4 4-8-6-7 9 1z" fill="#2a2f52" stroke="#4b5590" stroke-width="1.5"/>
     <ellipse cx="32" cy="40" rx="9" ry="6" fill="#fff" opacity=".3"/>`),
  'Himbeere': svg(g('hi', [[0, '#ff8a9a'], [.6, '#d6264a'], [1, '#8f0f2c']]),
    `<path d="M40 10c4 6 16 6 20 0 2 6-2 10-6 11h-8c-4-1-8-5-6-11z" fill="#6c9a4b"/>
     ${[[50, 24], [36, 28], [64, 28], [26, 40], [43, 39], [58, 39], [74, 40], [20, 54], [35, 53], [50, 52], [65, 53], [80, 54], [24, 68], [39, 67], [54, 67], [69, 67], [32, 81], [47, 81], [62, 80], [76, 72], [44, 92], [58, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.6" fill="url(#hi)"/><circle cx="${x - 2.5}" cy="${y - 3}" r="2" fill="#fff" opacity=".45"/>`).join('')}`),
  'Kirsche': svg(g('ki', [[0, '#ff6b6b'], [.55, '#c01730'], [1, '#6d0716']]),
    `<path d="M52 38C54 22 60 12 72 5" fill="none" stroke="#5f7a34" stroke-width="3.5" stroke-linecap="round"/>
     <path d="M72 5c-10 2-14 8-12 14 8-2 12-7 12-14z" fill="#7fa64e"/>
     <path d="M50 38c-6-6-22-6-30 4-10 12-8 34 6 44 10 8 26 9 38 2 14-8 18-28 10-40-6-10-18-14-24-10z" fill="url(#ki)"/>
     <ellipse cx="32" cy="52" rx="8" ry="11" fill="#fff" opacity=".3"/>`),
  'Erdbeere': svg(g('er', [[0, '#ff7b7b'], [.6, '#e0283a'], [1, '#a1101f']]),
    `<path d="M14 30c12-10 60-10 72 0 6 6 2 24-8 40C66 88 56 95 50 95S34 88 22 70C12 54 8 36 14 30z" fill="url(#er)"/>
     ${[[28, 40], [42, 38], [58, 38], [72, 40], [34, 52], [50, 50], [66, 52], [26, 56], [74, 56], [40, 64], [56, 64], [48, 77], [36, 72], [62, 74], [50, 88]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#f7d774"/>`).join('')}
     <path d="M50 22l-14-12 4 13-18-3 14 10-14 6 18 0 10 8 10-8h18l-14-6 14-10-18 3 4-13z" fill="#4f8a3a"/>`),
  'Feige': svg(g('fe', [[0, '#b783b8'], [.6, '#6b2f6e'], [1, '#3b1440']]),
    `<path d="M50 8c-3 0-5 4-5 9 0 6-6 10-14 18-12 12-20 26-20 40 0 14 14 22 39 22s39-8 39-22c0-14-8-28-20-40-8-8-14-12-14-18 0-5-2-9-5-9z" fill="url(#fe)"/>
     <path d="M47 4h6v8h-6z" fill="#6a7a3a"/><g fill="none" stroke="#3b1440" stroke-width="1" opacity=".4"><path d="M50 20c-12 20-16 46-14 74"/><path d="M50 20c12 20 16 46 14 74"/><path d="M50 20v76"/></g>
     <ellipse cx="34" cy="60" rx="7" ry="12" fill="#fff" opacity=".2"/>`),
  'Limette': svg(g('lm', [[0, '#c8e88a'], [.6, '#6aab2c'], [1, '#3b6e16']]),
    `<path d="M6 50c0-20 20-36 44-36s44 16 44 36-20 36-44 36S6 70 6 50z" fill="url(#lm)"/><circle cx="6" cy="50" r="3" fill="#5c8f2a"/><circle cx="94" cy="50" r="2.5" fill="#86b04c"/>
     ${Array.from({ length: 28 }, (_, i) => `<circle cx="${18 + (i * 37) % 66}" cy="${26 + (i * 23) % 50}" r=".9" fill="#3b6e16" opacity=".45"/>`).join('')}
     <ellipse cx="34" cy="32" rx="14" ry="6" fill="#fff" opacity=".3"/>`),
  'Pflaume': svg(g('pf', [[0, '#8f8ad1'], [.6, '#3f2e7c'], [1, '#22163f']]),
    `<ellipse cx="50" cy="52" rx="38" ry="44" fill="url(#pf)"/><ellipse cx="50" cy="52" rx="38" ry="44" fill="#d5d1f2" opacity=".18"/>
     <path d="M52 9c-6 16-6 50 0 86" fill="none" stroke="#22163f" stroke-width="2" opacity=".5"/><path d="M50 9l3-5" stroke="#6b5a2e" stroke-width="3" stroke-linecap="round"/>
     <ellipse cx="34" cy="34" rx="8" ry="12" fill="#fff" opacity=".25"/>`),
  'Zitrone': svg(g('zi', [[0, '#fff7b0'], [.6, '#f4d22b'], [1, '#c9a10b']]),
    `<path d="M5 50c4-4 8-6 12-8 8-18 22-26 33-26s25 8 33 26c4 2 8 4 12 8-4 4-8 6-12 8-8 18-22 26-33 26S25 76 17 58c-4-2-8-4-12-8z" fill="url(#zi)"/>
     ${Array.from({ length: 30 }, (_, i) => [24 + (i * 41) % 52, 30 + (i * 29) % 40]).filter(([x, y]) => ((x - 50) / 30) ** 2 + ((y - 50) / 26) ** 2 < 1).map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#c9a10b" opacity=".5"/>`).join('')}
     <ellipse cx="36" cy="32" rx="14" ry="5" fill="#fff" opacity=".45"/>`),
  'Apfel': svg(g('ap', [[0, '#ffb3a1'], [.45, '#e0403a'], [1, '#8d1a1a']]),
    `<path d="M50 26c-8-6-20-8-30-2C8 32 4 48 8 64c4 18 16 30 28 30 6 0 10-3 14-3s8 3 14 3c12 0 24-12 28-30 4-16 0-32-12-40-10-6-22-4-30 2z" fill="url(#ap)"/>
     <path d="M50 26c0-8 2-14 6-20" fill="none" stroke="#5b3a1e" stroke-width="3.5" stroke-linecap="round"/><path d="M56 14c8-8 20-8 26-4-6 8-18 10-26 4z" fill="#5f9a3a"/>
     <path d="M70 40c4 6 6 14 4 22" fill="none" stroke="#f6d36b" stroke-width="3" opacity=".35"/><ellipse cx="28" cy="42" rx="7" ry="12" fill="#fff" opacity=".3"/>`),
  'Avocado': svg(g('av', [[0, '#5f7d3a'], [1, '#22330f']]) + g('avf', [[0, '#f2f2b0'], [.7, '#c5d86a'], [1, '#8fae3c']]) + g('avs', [[0, '#c48b5a'], [1, '#6b3d1c']]),
    `<path d="M50 5c-12 0-18 12-22 26-3 10-14 22-14 38 0 16 16 27 36 27s36-11 36-27c0-16-11-28-14-38C68 17 62 5 50 5z" fill="url(#av)"/>
     <path d="M50 11c-9 0-14 10-17 22-3 10-13 21-13 36 0 13 13 22 30 22s30-9 30-22c0-15-10-26-13-36-3-12-8-22-17-22z" fill="url(#avf)"/>
     <circle cx="50" cy="64" r="16" fill="url(#avs)"/><ellipse cx="45" cy="58" rx="5" ry="3" fill="#fff" opacity=".3"/>`),
  'Birne': svg(g('bi', [[0, '#f4f3a0'], [.6, '#bfcf4a'], [1, '#6f8a1f']]),
    `<path d="M50 16c-8 0-12 8-12 18 0 8-6 12-12 20-8 10-10 22-6 30 5 10 17 12 30 12s25-2 30-12c4-8 2-20-6-30-6-8-12-12-12-20 0-10-4-18-12-18z" fill="url(#bi)"/>
     <path d="M50 16c0-5 2-9 5-12" fill="none" stroke="#5b3a1e" stroke-width="3" stroke-linecap="round"/><ellipse cx="34" cy="66" rx="6" ry="12" fill="#fff" opacity=".3"/>
     ${Array.from({ length: 14 }, (_, i) => `<circle cx="${30 + (i * 31) % 40}" cy="${44 + (i * 17) % 44}" r=".9" fill="#6f8a1f" opacity=".5"/>`).join('')}`),
  'Paprika': svg(g('pa', [[0, '#ff8a7a'], [.5, '#d7261c'], [1, '#7d0e08']]),
    `<path d="M50 22c-10-4-26-4-34 6-8 10-6 28-2 44 3 14 10 24 20 24 6 0 10-4 16-4s10 4 16 4c10 0 17-10 20-24 4-16 6-34-2-44-8-10-24-10-34-6z" fill="url(#pa)"/>
     <path d="M50 26c-4 20-4 46 0 70M30 28c-6 20-4 44 4 66M70 28c6 20 4 44-4 66" fill="none" stroke="#7d0e08" stroke-width="1.6" opacity=".35"/>
     <path d="M40 24c2-6 6-8 10-8s8 2 10 8c-6 3-14 3-20 0z" fill="#3f7a2a"/><path d="M50 16c0-6 2-10 6-12" fill="none" stroke="#3f7a2a" stroke-width="5" stroke-linecap="round"/>
     <ellipse cx="28" cy="48" rx="5" ry="14" fill="#fff" opacity=".35"/>`),
  'Mango': svg(g('ma', [[0, '#ffe27a'], [.45, '#f59b2e'], [1, '#c2321e']], true, 'cx="65%" cy="35%"'),
    `<path d="M12 60C8 36 26 12 52 8c22-3 38 12 38 32 0 26-18 52-44 52-18 0-31-14-34-32z" fill="url(#ma)"/>
     <path d="M80 18c4-4 8-6 12-6" fill="none" stroke="#6b5a2e" stroke-width="3" stroke-linecap="round"/><ellipse cx="62" cy="30" rx="12" ry="6" fill="#fff" opacity=".3" transform="rotate(-20 62 30)"/>`),
  'Banane': svg(g('ba', [[0, '#fff3a0'], [.5, '#f6d330'], [1, '#c79a12']], false, 'x1="0" y1="0" x2="0.3" y2="1"'),
    `<path d="M10 30c4-4 8-4 10 0 10 26 32 40 60 36 6-1 10 2 12 6-4 12-24 22-44 20C24 90 8 64 10 30z" fill="url(#ba)"/>
     <path d="M20 34c8 26 28 40 58 38" fill="none" stroke="#c79a12" stroke-width="1.8" opacity=".6"/>
     <path d="M7 24l5-2 6 8-5 3z" fill="#5b4a1c"/><circle cx="92" cy="72" r="2.5" fill="#3a2e12"/>`),
  'Karotte': svg(g('ka', [[0, '#ffb35c'], [.6, '#ee7a1a'], [1, '#b44a08']], false, 'x1="0" y1="0" x2="1" y2="0"'),
    `<path d="M28 24c8-6 22-6 28 2 3 4-2 20-8 38-6 18-12 30-15 30-3 0-5-12-6-30-1-18-4-34 1-40z" fill="url(#ka)" transform="rotate(-8 40 50)"/>
     <g stroke="#b44a08" stroke-width="1.4" opacity=".5" transform="rotate(-8 40 50)"><path d="M32 36h8M44 44h8M34 54h7M42 64h6M36 74h5"/></g>
     <path d="M40 22C36 12 30 8 24 6c6 6 8 12 10 18M44 22c0-10 4-16 10-18-2 6-4 12-4 20M47 24c6-8 14-10 20-8-6 4-12 6-16 12" fill="#5c9a3a" stroke="#4a8a2c" stroke-width="2.5" stroke-linecap="round" transform="rotate(-8 40 50)"/>`),
  'Papaya': svg(g('pp', [[0, '#ffb070'], [.7, '#f3742b'], [1, '#c4471a']]),
    `<path d="M50 5c-14 0-22 14-24 30-2 18-8 26-8 38 0 14 14 22 32 22s32-8 32-22c0-12-6-20-8-38C72 19 64 5 50 5z" fill="#7fae3a"/>
     <path d="M50 10c-12 0-18 12-20 26-2 16-7 24-7 36 0 12 12 19 27 19s27-7 27-19c0-12-5-20-7-36-2-14-8-26-20-26z" fill="url(#pp)"/>
     <path d="M50 32c-7 0-10 10-10 22s3 22 10 22 10-10 10-22-3-22-10-22z" fill="#c95a20"/>
     ${[[46, 40], [54, 42], [48, 50], [55, 53], [45, 59], [52, 62], [48, 70], [55, 70], [50, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#1f1a18"/>`).join('')}`),
  'Grapefruit': svg(g('gr', [[0, '#ffb39a'], [.7, '#ef6a5a'], [1, '#c33d33']]),
    `<circle cx="50" cy="50" r="45" fill="#f6c25a"/><circle cx="50" cy="50" r="41" fill="#fbe7c4"/><circle cx="50" cy="50" r="38" fill="url(#gr)"/>
     ${Array.from({ length: 10 }, (_, i) => `<path d="M50 50L${50 + 38 * Math.cos(i * Math.PI / 5)} ${50 + 38 * Math.sin(i * Math.PI / 5)}" stroke="#fbe7c4" stroke-width="2.2"/>`).join('')}
     <circle cx="50" cy="50" r="4" fill="#fbe7c4"/>`),
  'Maiskolben': svg(g('mk', [[0, '#fff09a'], [1, '#e8b81e']]),
    `<path d="M50 8c-12 0-16 14-16 40s4 46 16 46 16-20 16-46S62 8 50 8z" fill="url(#mk)" transform="rotate(25 50 50)"/>
     <g transform="rotate(25 50 50)" fill="#f2c935" stroke="#d7a516" stroke-width=".8">${Array.from({ length: 5 }, (_, c) => Array.from({ length: 13 }, (_, r) => `<rect x="${37 + c * 5.4}" y="${13 + r * 6.2}" width="4.6" height="5.4" rx="2"/>`).join('')).join('')}</g>
     <path d="M30 96C26 70 30 46 40 30c-2 24 2 46 10 62zM70 96c4-26 0-50-10-66 2 24-2 46-10 62z" fill="#8bbf5a" opacity=".95" transform="rotate(25 50 50)"/>`),
  'Blumenkohl': svg(g('bk', [[0, '#fffdf2'], [.7, '#f1e6c4'], [1, '#d4c494']]),
    `<path d="M8 60c6 20 20 32 42 32s36-12 42-32c-10 8-24 10-42 10S18 68 8 60z" fill="#5f9a46"/><path d="M14 66c4 12 16 22 36 22s32-10 36-22c-12 12-60 12-72 0z" fill="#7fb35a"/>
     ${[[50, 24], [32, 30], [68, 30], [20, 44], [38, 40], [62, 40], [80, 44], [28, 56], [50, 52], [72, 56], [40, 62], [60, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="url(#bk)"/>`).join('')}
     ${[[46, 20], [30, 27], [66, 26], [36, 37], [60, 37], [48, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".7"/>`).join('')}`),
  'Salatkopf': svg(g('sk', [[0, '#e4f6b6'], [.6, '#9ccf5c'], [1, '#4f8d2a']]),
    `<circle cx="50" cy="54" r="42" fill="#4f8d2a"/><path d="M10 54c0-24 18-42 40-42s40 18 40 42c-6-10-22-16-40-16S16 44 10 54z" fill="#6aa83c"/>
     <circle cx="50" cy="52" r="32" fill="url(#sk)"/><path d="M26 60c6-16 16-22 24-22s18 6 24 22c-8-8-16-10-24-10s-16 2-24 10z" fill="#c4e58c"/>
     <path d="M50 30v36M36 40l14 12 14-12" fill="none" stroke="#f2fbe0" stroke-width="2" opacity=".7"/>`),
  'Brokkoli': svg(g('br', [[0, '#8fcf6a'], [.6, '#3f8a2c'], [1, '#1f5418']]),
    `<path d="M40 56h20l4 38H36z" fill="#8bbf5a"/><path d="M44 60l-10 14M56 60l10 12" stroke="#8bbf5a" stroke-width="6" stroke-linecap="round"/>
     ${[[50, 22], [32, 28], [68, 28], [20, 42], [40, 38], [60, 38], [80, 42], [30, 54], [50, 50], [70, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="url(#br)"/>`).join('')}
     ${Array.from({ length: 26 }, (_, i) => `<circle cx="${16 + (i * 37) % 70}" cy="${14 + (i * 19) % 46}" r="1.5" fill="#bfe69a" opacity=".6"/>`).join('')}`),
  'Aubergine': svg(g('au', [[0, '#9a6bb8'], [.5, '#4a1f63'], [1, '#22082f']], true, 'cx="40%" cy="30%"'),
    `<path d="M22 24c14-8 30 0 44 18 14 18 26 26 26 38 0 12-12 16-24 12-18-6-34-24-44-38-8-12-10-24-2-30z" fill="url(#au)"/>
     <path d="M8 10c6 0 10 4 12 8M14 22c4-6 12-8 18-4-2 6-6 10-12 10-6 0-8-2-6-6z" fill="#4f8a3a" stroke="#4f8a3a" stroke-width="4" stroke-linecap="round"/>
     <ellipse cx="40" cy="36" rx="16" ry="5" fill="#fff" opacity=".25" transform="rotate(35 40 36)"/>`),
  'Butternut-Kürbis': svg(g('bn', [[0, '#fbe3b2'], [.6, '#e6b86a'], [1, '#b98236']]),
    `<path d="M50 6c-10 0-12 8-12 20s-2 22-12 32C18 66 16 76 20 84c6 10 18 12 30 12s24-2 30-12c4-8 2-18-6-26-10-10-12-20-12-32S60 6 50 6z" fill="url(#bn)"/>
     <path d="M46 6h8V0h-8z" fill="#7a6a3a"/><circle cx="50" cy="86" r="3" fill="#b98236"/><ellipse cx="40" cy="30" rx="4" ry="14" fill="#fff" opacity=".3"/>`),
  'Kokosnuss': svg(g('ko', [[0, '#a5774c'], [.6, '#6b4224'], [1, '#3d2210']]),
    `<circle cx="50" cy="52" r="44" fill="url(#ko)"/>
     ${Array.from({ length: 60 }, (_, i) => { const a = i * 2.4, r = 10 + (i * 7) % 32; const x = 50 + r * Math.cos(a), y = 52 + r * Math.sin(a); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(3 * Math.cos(a + 1)).toFixed(1)} ${(3 * Math.sin(a + 1)).toFixed(1)}" stroke="#2c180a" stroke-width="1" opacity=".55"/>`; }).join('')}
     <circle cx="42" cy="34" r="4" fill="#2c180a"/><circle cx="56" cy="32" r="4" fill="#2c180a"/><circle cx="50" cy="44" r="4" fill="#2c180a"/>`),
  'Ananas': svg(g('an', [[0, '#ffd56a'], [.6, '#e0a12a'], [1, '#9a6314']]),
    `<path d="M50 30L40 4l6 14-14-12 8 18-16-6 14 14h24l14-14-16 6 8-18-14 12 6-14z" fill="#3f8a3a"/>
     <ellipse cx="50" cy="64" rx="26" ry="32" fill="url(#an)"/>
     <g stroke="#9a6314" stroke-width="1.5" opacity=".7" fill="none"><path d="M28 48l40 40M26 62l30 30M34 38l38 38M46 34l28 28M72 48L32 88M74 62L44 92M66 38L28 76M54 34L26 62"/></g>
     ${[[50, 44], [40, 54], [60, 54], [50, 64], [40, 74], [60, 74], [50, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#6b3d0c"/>`).join('')}`),
  'Chinakohl': svg(g('ck', [[0, '#fbfde8'], [.6, '#e2f0b0'], [1, '#a9cf6a']], false, 'x1="0" y1="1" x2="0" y2="0"'),
    `<path d="M50 96c-14 0-20-12-20-36S36 8 50 4c14 4 20 32 20 56s-6 36-20 36z" fill="url(#ck)"/>
     <path d="M34 60c-2-26 4-46 16-56-6 18-8 40-6 62-4 0-8-2-10-6zM66 60c2-26-4-46-16-56 6 18 8 40 6 62 4 0 8-2 10-6z" fill="#a9cf6a" opacity=".8"/>
     <path d="M50 20v74M42 40l8 10 8-10M40 60l10 10 10-10" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`),
  'Sellerieknolle': svg(g('sl', [[0, '#f1e3c4'], [.6, '#cdb588'], [1, '#8f774c']]),
    `<path d="M20 50c-4-16 8-30 30-30s34 14 30 30c4 10 0 26-10 34-8 8-18 10-20 10s-12-2-20-10C20 76 16 60 20 50z" fill="url(#sl)"/>
     <path d="M30 22c-2-10 0-16 4-20M42 20c0-10 2-14 4-18M56 20c2-8 6-14 10-16M64 24c4-6 10-8 14-8" stroke="#7fae4a" stroke-width="5" stroke-linecap="round" fill="none"/>
     <path d="M30 86c-4 4-8 6-12 6M50 94v6M70 86c4 4 8 6 12 6M24 70c-6 0-10 2-14 4" stroke="#8f774c" stroke-width="2" fill="none"/>
     ${Array.from({ length: 16 }, (_, i) => `<circle cx="${28 + (i * 23) % 46}" cy="${36 + (i * 31) % 46}" r="2" fill="#8f774c" opacity=".35"/>`).join('')}`),
  'Honigmelone': svg(g('hm', [[0, '#fffbd6'], [.6, '#f0e08a'], [1, '#c8b44a']]),
    `<ellipse cx="50" cy="52" rx="45" ry="38" fill="url(#hm)"/><ellipse cx="30" cy="38" rx="14" ry="6" fill="#fff" opacity=".45"/>
     <path d="M5 52c2-2 4-2 6 0" stroke="#8a7a2a" stroke-width="2"/>`),
  'Weißkohl': svg(g('wk', [[0, '#f4fbe0'], [.6, '#cbe5a0'], [1, '#89b35a']]),
    `<circle cx="50" cy="52" r="44" fill="url(#wk)"/>
     <path d="M50 10c-10 14-12 30-10 44M50 10c10 14 12 30 10 44M20 30c12 4 22 12 26 22M80 30c-12 4-22 12-26 22M10 56c14-2 28 2 36 8M90 56c-14-2-28 2-36 8" fill="none" stroke="#f7fcea" stroke-width="2.2" opacity=".9"/>
     <path d="M8 60c4 20 22 34 42 34s38-14 42-34c-8 12-24 18-42 18S16 72 8 60z" fill="#89b35a" opacity=".6"/>`),
  'Römersalat': svg(g('rs', [[0, '#e8f7c4'], [.6, '#8fca5a'], [1, '#3f7f22']], false, 'x1="0" y1="1" x2="0" y2="0"'),
    `<path d="M50 96c-10 0-16-8-18-24-4-26 2-56 18-68 16 12 22 42 18 68-2 16-8 24-18 24z" fill="url(#rs)"/>
     <path d="M32 72c-8-14-10-36-2-54 4 20 8 40 14 58zM68 72c8-14 10-36 2-54-4 20-8 40-14 58z" fill="#5f9f3a"/>
     <path d="M50 12v82" stroke="#f2fbe0" stroke-width="3" opacity=".9"/><path d="M50 30l-8-6M50 30l8-6M50 50l-10-6M50 50l10-6M50 70l-10-6M50 70l10-6" stroke="#f2fbe0" stroke-width="1.5"/>`),
  'Mangold-Bund': svg(g('mg', [[0, '#6fae4a'], [1, '#2f6a1e']]),
    `<path d="M30 60C14 50 10 26 20 8c10 10 20 30 16 52zM50 58C38 44 40 18 50 4c10 14 12 40 0 54zM70 60c-4-22 6-42 16-52 10 18 6 42-16 52z" fill="url(#mg)"/>
     <path d="M28 20l6 36M50 10v46M72 20l-6 36" stroke="#d23a4a" stroke-width="2"/>
     <path d="M34 58l6 38M50 56v40M66 58l-6 38" stroke="#d23a4a" stroke-width="7" stroke-linecap="round"/><rect x="36" y="78" width="28" height="6" rx="2" fill="#c9a46a"/>`),
  'Lauchstange': svg(g('la', [[0, '#ffffff'], [.45, '#eef6d8'], [.7, '#9fcf6a'], [1, '#2f6f2a']], false, 'x1="0" y1="0" x2="1" y2="0"'),
    `<path d="M5 44h55l35-12v8l-30 10 30 10v8L60 56H5z" fill="url(#la)"/>
     <path d="M2 46c2 0 3 2 3 4s-1 4-3 4" stroke="#c9b98a" stroke-width="3" fill="none"/>
     <path d="M15 47h40M15 53h40" stroke="#dfe9c4" stroke-width="1.2"/><path d="M60 44l35-12M60 56l35 12" stroke="#2f6f2a" stroke-width="1.5"/>`),
  'kleine Wassermelone': svg(g('wm', [[0, '#7fc25a'], [.6, '#2f7d2a'], [1, '#174a16']]),
    `<ellipse cx="50" cy="50" rx="45" ry="40" fill="url(#wm)"/>
     <g fill="none" stroke="#123d12" stroke-width="5" opacity=".7"><path d="M50 10c-6 12-6 68 0 80"/><path d="M30 14c-12 14-12 58 0 72"/><path d="M70 14c12 14 12 58 0 72"/><path d="M14 30c-6 14-6 26 0 40"/><path d="M86 30c6 14 6 26 0 40"/></g>
     <ellipse cx="32" cy="28" rx="12" ry="5" fill="#fff" opacity=".25"/>`),
  'Kürbis': svg(g('ku', [[0, '#ffc27a'], [.6, '#ef8420'], [1, '#a84a0c']]),
    `<ellipse cx="50" cy="58" rx="45" ry="34" fill="url(#ku)"/>
     <path d="M50 24c-14 0-18 16-18 34s4 34 18 34 18-16 18-34-4-34-18-34z" fill="#f7a04a" opacity=".55"/>
     <g fill="none" stroke="#a84a0c" stroke-width="1.8" opacity=".55"><path d="M50 24v68"/><path d="M32 28c-8 14-8 46 0 60"/><path d="M68 28c8 14 8 46 0 60"/><path d="M16 36c-6 12-6 32 0 44"/><path d="M84 36c6 12 6 32 0 44"/></g>
     <path d="M46 26c0-10 2-16 8-20l4 4c-4 4-6 8-6 16z" fill="#6b5a2e"/><path d="M58 12c8-4 16-2 20 4-8 2-14 2-20-4z" fill="#5f9a3a"/>`)
};

// Länge des Babys in Millimetern je SSW (wie in WEEKS, für die Originalgrößen-Anzeige)
export const LEN_MM = { 4: 1, 5: 2, 6: 4, 7: 10, 8: 16, 9: 23, 10: 31, 11: 41, 12: 54, 13: 74, 14: 87, 15: 101, 16: 116, 17: 130, 18: 142, 19: 153, 20: 256, 21: 267, 22: 278, 23: 289, 24: 300, 25: 346, 26: 356, 27: 366, 28: 376, 29: 386, 30: 399, 31: 411, 32: 424, 33: 437, 34: 450, 35: 462, 36: 474, 37: 486, 38: 498, 39: 507, 40: 512, 41: 520 };
