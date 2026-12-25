'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const fc = require('fast-check');

const installer = path.join(__dirname, '..', 'create-agent-rules', 'index.js');

// Property: installing only adds skills. Rule files are left to lgm-init.
test('installer never touches project instruction files', async () => {
  const text = fc.option(fc.string(), { nil: undefined });
  await fc.assert(
    fc.asyncProperty(text, text, text, async (agents, claude, rule) => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-rules-'));
      const files = { 'AGENTS.md': agents, 'CLAUDE.md': claude, '.agent_rules/BASE_RULES.md': rule };
      try {
        fs.mkdirSync(path.join(dir, '.agent_rules'));
        for (const [file, body] of Object.entries(files)) {
          if (body !== undefined) fs.writeFileSync(path.join(dir, file), body);
        }
        execFileSync(process.execPath, [installer], { cwd: dir, stdio: 'ignore' });
        for (const [file, body] of Object.entries(files)) {
          const full = path.join(dir, file);
          assert.strictEqual(fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : undefined,
            body === undefined ? undefined : Buffer.from(body).toString('utf8'), file);
        }
      } finally {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    }),
    { numRuns: 25, examples: [[undefined, undefined, undefined]] },
  );
});
