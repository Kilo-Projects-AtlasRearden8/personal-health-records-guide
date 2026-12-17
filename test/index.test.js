import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(p, 'utf8');
}

function list(dir) {
  return readdirSync(dir);
}

const DOCS = list(`${ROOT}/docs`);
const SITE = list(`${ROOT}/site`);

test('docs folder contains three guide markdown files', () => {
  assert.ok(DOCS.includes('organizing-medical-records.md'));
  assert.ok(DOCS.includes('immunization-tracker.md'));
  assert.ok(DOCS.includes('lab-results-guide.md'));
});

test('site contains printable log sheets and index', () => {
  assert.ok(SITE.includes('index.html'));
  assert.ok(SITE.includes('print-logs.html'));
});

test('main manual references the other two guides with local links', () => {
  const main = read(`${ROOT}/docs/organizing-medical-records.md`);
  assert.ok(main.includes('./immunization-tracker.md'));
  assert.ok(main.includes('./lab-results-guide.md'));
});

test('immunization tracker references main manual with local link', () => {
  const it = read(`${ROOT}/docs/immunization-tracker.md`);
  assert.ok(it.includes('./organizing-medical-records.md'));
});

test('lab results guide references main manual with local link', () => {
  const lg = read(`${ROOT}/docs/lab-results-guide.md`);
  assert.ok(lg.includes('./organizing-medical-records.md'));
});

test('README has a Usage section with runnable commands', () => {
  const readme = read(`${ROOT}/README.md`);
  assert.ok(/^#+\s*Usage$/m.test(readme));
  assert.ok(readme.includes('npm test') || readme.includes('node --test'));
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read(`${ROOT}/README.md`);
  assert.ok(readme.includes('Asdale Dynamics, LLC'));
});

test('LICENSE has exact copyright line', () => {
  const license = read(`${ROOT}/LICENSE`);
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
});

test('docs total at least 3000 words', () => {
  let total = 0;
  for (const f of DOCS) {
    const text = read(`${ROOT}/docs/${f}`);
    total += text.split(/\s+/).filter(Boolean).length;
  }
  assert.ok(total >= 3000, `expected >= 3000 words, got ${total}`);
});

test('no TODO, stub, or placeholder content in docs', () => {
  const tokens = ['TODO', 'FIXME', 'XXX', 'placeholder', 'lorem ipsum', 'stub'];
  for (const f of DOCS) {
    const text = read(`${ROOT}/docs/${f}`);
    for (const t of tokens) {
      assert.ok(!new RegExp(t, 'i').test(text), `found "${t}" in ${f}`);
    }
  }
});

test('print-logs.html contains all four log sheet types', () => {
  const html = read(`${ROOT}/site/print-logs.html`);
  assert.ok(html.includes('Immunization Tracker'));
  assert.ok(html.includes('Lab Results Log'));
  assert.ok(html.includes('Medication List'));
  assert.ok(html.includes('Emergency Information Sheet'));
});
