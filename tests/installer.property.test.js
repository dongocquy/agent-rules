'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const fc = require('fast-check');

const installer = path.join(__dirname, '..', 'create-agent-rules', 'index.js');

function runIn(dir) {
  execFileSync(process.execPath, [installer], { cwd: dir, stdio: 'ignore' });
  return fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
}

// Property: for any starting state, installing N >= 2 times gives the same
// AGENTS.md as installing once, and the original content stays as a prefix.
test('installer is idempotent and preserves existing AGENTS.md', async () => {
  await fc.assert(
    fc.property(
      fc.option(fc.string(), { nil: undefined }),
      fc.integer({ min: 2, max: 3 }),
      (existing, runs) => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-rules-'));
        try {
          if (existing !== undefined) fs.writeFileSync(path.join(dir, 'AGENTS.md'), existing);
          const first = runIn(dir);
          for (let i = 1; i < runs; i++) assert.strictEqual(runIn(dir), first);
          if (existing !== undefined) {
            const onDisk = Buffer.from(existing).toString('utf8');
            assert.ok(first.startsWith(onDisk));
          }
        } finally {
          fs.rmSync(dir, { recursive: true, force: true });
        }
      },
    ),
    { numRuns: 30, examples: [[undefined, 2]] },
  );
});

// Installs made by 1.0.2 into an empty project carry no marker.
test('installer does not duplicate a marker-less 1.0.2 install', async () => {
  await fc.assert(
    fc.property(fc.string(), (suffix) => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-rules-'));
      try {
        const legacy = '# AGENTS.md — Entry point (agent-rules)\n' + suffix;
        fs.writeFileSync(path.join(dir, 'AGENTS.md'), legacy);
        assert.strictEqual(runIn(dir), Buffer.from(legacy).toString('utf8'));
      } finally {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    }),
    { numRuns: 20 },
  );
});
