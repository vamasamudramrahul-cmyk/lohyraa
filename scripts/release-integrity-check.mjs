#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appRoot = path.join(root, 'src', 'app');
const registerPath = path.join(root, 'docs', 'screen-id-traceability.json');
const expectedExcluded = ['AUTH-01', 'AUTH-02', 'AUTH-03', 'AUTH-04', 'AUTH-05', 'AUTH-06', 'HIR-05'];
const failures = [];
function collectPages(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? collectPages(full) : (entry.isFile() && entry.name === 'page.tsx' ? [full] : []);
  });
}
const pages = collectPages(appRoot);
let records = [];
try { records = JSON.parse(fs.readFileSync(registerPath, 'utf8')); }
catch (error) { failures.push(`Unable to read screen register: ${error.message}`); }
const ids = records.map(item => item.screen_id);
const uniqueIds = new Set(ids);
const excluded = records.filter(item => item.acceptance_disposition === 'excluded-by-approved-scope').map(item => item.screen_id).sort();
const expected = [...expectedExcluded].sort();
if (pages.length !== 49) failures.push(`Expected 49 App Router page files; found ${pages.length}.`);
if (records.length !== 132) failures.push(`Expected 132 screen records; found ${records.length}.`);
if (uniqueIds.size !== ids.length) failures.push(`Screen IDs are not unique (${uniqueIds.size} unique of ${ids.length}).`);
if (JSON.stringify(excluded) !== JSON.stringify(expected)) failures.push(`Excluded IDs changed: ${excluded.join(', ')}.`);
if (records.some(item => !item.runtime_acceptance)) failures.push('One or more screen records lack runtime_acceptance.');
const active = records.length - excluded.length;
console.log(`LOHYRA release integrity preflight`);
console.log(`App Router page files: ${pages.length}/49`);
console.log(`Screen records: ${records.length}/132 (${uniqueIds.size} unique)`);
console.log(`Approved exclusions: ${excluded.length}/7 (${excluded.join(', ')})`);
console.log(`Active screen arithmetic: ${active} (132 total - 7 excluded)`);
console.log(`Known authority discrepancy: project notes also cite 126 active; this check does not resolve or alter that decision.`);
if (failures.length) {
  console.error('\nFAIL');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('\nPASS — source inventory and approved exclusions match the locked baseline.');
  console.log('NOTE — this is a static integrity check, not route rendering or browser acceptance.');
}
