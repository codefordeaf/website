import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import ranges from '@fontsource-variable/m-plus-1-code/unicode.json' with { type: 'json' };
import { create as readFont } from 'fontkitten';
import { parse } from 'parse5';
import subsetFont from 'subset-font';

const fontPackage = import.meta.resolve('@fontsource-variable/m-plus-1-code/package.json');

// These are the font roles in site.css. Children inherit their parent's font,
// including headings and inline elements rendered from project Markdown.
function codeText(node, inheritsCode = false) {
  if (node.nodeName === '#text') return inheritsCode ? node.value : '';
  if (['head', 'script', 'style', 'template'].includes(node.tagName)) return '';

  const classes = node.attrs?.find(attr => attr.name === 'class')?.value.split(/\s+/) ?? [];
  const isHeading = ['h1', 'h2', 'h3'].includes(node.tagName);
  const usesCode = !classes.includes('label-ja') && (isHeading || classes.includes('font-code') || inheritsCode);
  const text = (node.childNodes ?? []).map(child => codeText(child, usesCode)).join('');
  return classes.includes('uppercase') ? text.toUpperCase() : text;
}

// Intersect the page's characters with each Unicode range supplied by Fontsource.
function usedInRange(used, range) {
  const points = [];
  for (const interval of range.split(',')) {
    const [first, last = first] = interval.slice(2).split('-').map(hex => parseInt(hex, 16));
    for (let point = first; point <= last; point++) {
      if (used.has(point)) points.push(point);
    }
  }
  return points;
}

export async function buildFontSubsets({ dir, logger }) {
  const page = new URL('index.html', dir);
  const html = await readFile(page, 'utf8');
  const text = codeText(parse(html)).replace(/[\t\r\n\f]+/g, ' ');
  const remaining = new Set(Array.from(text, char => char.codePointAt(0)));
  const fontDir = new URL('fonts/', dir);
  await mkdir(fontDir, { recursive: true });

  const rules = [];
  let bytes = 0;
  // Fontsource ranges overlap. Browsers try the last matching face first,
  // then fall back if that file doesn't actually contain the glyph.
  for (const [slice, range] of Object.entries(ranges).reverse()) {
    const candidates = usedInRange(remaining, range);
    if (!candidates.length) continue;

    const id = slice.replace(/[\[\]]/g, '');
    const source = new URL(`files/m-plus-1-code-${id}-wght-normal.woff2`, fontPackage);
    const input = await readFile(source);
    const face = readFont(input);
    const points = candidates.filter(point => face.hasGlyphForCodePoint(point));
    if (!points.length) continue;
    for (const point of points) remaining.delete(point);

    const font = await subsetFont(input, String.fromCodePoint(...points), {
      targetFormat: 'woff2',
      preserveNameIds: [0, 13, 14], // Copyright, license and license URL.
    });
    const hash = createHash('sha256').update(font).digest('hex').slice(0, 16);
    const file = `m-plus-1-code-${id}.${hash}.woff2`;
    await writeFile(new URL(file, fontDir), font);
    bytes += font.length;

    const unicode = points.map(point => `U+${point.toString(16)}`).join(',');
    rules.push(`@font-face{font-family:'M PLUS 1 Code Variable';font-style:normal;font-weight:100 700;font-display:swap;src:url('/fonts/${file}') format('woff2');unicode-range:${unicode}}`);
  }

  await writeFile(page, html.replace('</head>', `<style>${rules.join('')}</style></head>`));
  logger.info(`Generated ${rules.length} WOFF2 subsets (${bytes.toLocaleString('en-US')} bytes).`);
}
