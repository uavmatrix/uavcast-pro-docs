#!/usr/bin/env node
/**
 * Lists the pages under docs/ that a language doesn't have yet: the file is
 * missing in i18n/<path>/, or is still the English text. Pages in
 * src/data/english-only.json don't count. Also lists translated pages whose
 * English page is gone. Exit code 1 when there are any.
 * Usage: npm run check:translations
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const englishOnly = JSON.parse(fs.readFileSync(path.join(site, 'src/data/english-only.json'), 'utf8'));
const pages = (dir) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, {recursive: true})
        .filter((f) => /\.mdx?$/.test(f))
        .map((f) => f.split(path.sep).join('/'))
    : [];

const english = pages(path.join(site, 'docs')).filter((f) => !englishOnly.some((p) => f.startsWith(p)));
const languages = fs.readdirSync(path.join(site, 'i18n'), {withFileTypes: true}).filter((d) => d.isDirectory());
const problems = [];
for (const {name} of languages) {
  const dir = path.join(site, 'i18n', name, 'docusaurus-plugin-content-docs', 'current');
  const own = new Set(pages(dir));
  for (const f of english) {
    if (!own.has(f)) problems.push(`${name}: missing ${f}`);
    else if (fs.readFileSync(path.join(dir, f)).equals(fs.readFileSync(path.join(site, 'docs', f)))) problems.push(`${name}: still English ${f}`);
  }
  for (const f of own) if (!fs.existsSync(path.join(site, 'docs', f))) problems.push(`${name}: no English page ${f}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s). Translate the pages, or add English-only ones to src/data/english-only.json.`);
  process.exit(1);
}
console.log(`All ${english.length} pages are translated in ${languages.length} languages.`);
