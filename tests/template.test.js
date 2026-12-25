'use strict';
// Template trong package phải khớp bản gốc và không chứa thông tin nội bộ.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const template = path.join(root, 'create-agent-rules', 'template');
const rules = fs.readdirSync(path.join(root, '.agent_rules')).sort();
const assets = path.join(template, 'skills', 'lgm-init', 'assets');
const walk = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name), base) : [path.relative(base, path.join(dir, e.name))]);
const skillFiles = walk(path.join(root, 'skills'));
const shipped = walk(template);

test('template mirrors the source files', () => {
  const expected = new Map(skillFiles.map((f) => [path.join('skills', f), path.join('skills', f)]));
  for (const f of rules) expected.set(path.join('skills', 'lgm-init', 'assets', '.agent_rules', f), path.join('.agent_rules', f));
  expected.set(path.join('skills', 'lgm-init', 'assets', 'AGENTS.md'), 'AGENTS.md');
  assert.deepStrictEqual([...shipped].sort(), [...expected.keys()].sort());
  for (const [copy, original] of expected) {
    let source = fs.readFileSync(path.join(root, original), 'utf8');
    // The first line of the root AGENTS.md is a rule for this repo only.
    if (original === 'AGENTS.md') source = source.split('\n').slice(2).join('\n');
    assert.strictEqual(fs.readFileSync(path.join(template, copy), 'utf8'), source, `${copy} differs`);
  }
});

test('template has no internal identifiers and no dead links', () => {
  const internal = /hermes|nousresearch|dtgsoft|\/home\/|[a-z]{2}-[a-z]+-\d_[A-Za-z0-9]{9}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[1-7][0-9a-f]{3}-[0-9a-f]{12}|\b[a-z0-9]{26}\b/;
  for (const file of shipped) {
    const text = fs.readFileSync(path.join(template, file), 'utf8');
    const hit = text.split('\n').find((line) => internal.test(line) && !line.includes('00000000-'));
    assert.strictEqual(hit, undefined, `${file}: ${hit}`);
    // Links must resolve where the files land in a project.
    const full = path.join(template, file);
    if (!full.startsWith(assets + path.sep)) continue;
    for (const [, link] of text.matchAll(/\]\(([^)#\s]+)/g)) {
      if (!link.startsWith('http')) {
        assert.ok(fs.existsSync(path.join(path.dirname(full), link)), `${file}: ${link}`);
      }
    }
  }
});
