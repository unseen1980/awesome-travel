import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'docs', 'data');

function tagEntry(description) {
  const d = description.toLowerCase();
  const tags = [];
  if (d.includes('free')) tags.push('free');
  if (d.includes('no key')) tags.push('no-key');
  if (d.includes('paid')) tags.push('paid');
  if (d.includes('mcp')) tags.push('mcp');
  if (d.includes('rest')) tags.push('rest');
  if (d.includes('dataset') || d.includes('csv') || d.includes('.json')) tags.push('dataset');
  if (d.includes('api')) tags.push('api');
  if (d.includes('embed')) tags.push('embeddable');
  return tags;
}

async function parseCatalog() {
  const md = await readFile(path.join(root, 'README.md'), 'utf8');
  const entries = [];
  let section = null;
  for (const line of md.split('\n')) {
    if (line.startsWith('### ')) section = line.slice(4).trim();
    if (line.startsWith('## ')) section = null;
    if (!section || !line.startsWith('| ')) continue;
    const cells = line.split('|').map((c) => c.trim()).filter(Boolean);
    if (cells.length < 3 || cells[0] === 'API' || cells[0].startsWith('---')) continue;
    const linkMatch = cells[2].match(/\((https?:\/\/[^)]+)\)/);
    const url = linkMatch ? linkMatch[1] : null;
    const name = cells[0].replace(/\[.*?\]\([^)]*\)/g, '').trim();
    if (!url || !name) continue;
    entries.push({ name, description: cells[1], url, section, tags: tagEntry(cells[1]) });
  }
  return entries;
}

const datasets = [
  ['Airports/airports_by_IATA.json', 'airports_by_IATA.json'],
  ['Airlines/airlines.json', 'airlines.json'],
  ['Aircrafts/planes.json', 'planes.json'],
  ['Routes/nonstop.json', 'nonstop.json'],
  ['datasets.json', 'datasets.json'],
  ['Countries/UNICODE-LICENSE.txt', 'UNICODE-LICENSE.txt'],
  ['DATA.md', 'DATA.md'],
  ['Routes/routes.json', 'routes.json'],
  ['Countries/240_countries_in_14_languages.json', 'countries.json'],
];

await mkdir(outDir, { recursive: true });
const entries = await parseCatalog();
await writeFile(path.join(outDir, 'catalog.json'), JSON.stringify(entries, null, 1));
for (const [src, dest] of datasets) {
  await copyFile(path.join(root, src), path.join(outDir, dest));
}
console.log(`Generated ${entries.length} catalog entries + ${datasets.length} datasets`);
