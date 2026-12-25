'use strict';
// lgm-init (skills/lgm-init/init.js) as shipped in the package.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const fc = require('fast-check');

const skillDir = path.join(__dirname, '..', 'create-agent-rules', 'template', 'skills', 'lgm-init');
const START = '<!-- @agent-rules:installed -->';
const END = '<!-- @agent-rules:end -->';

async function inTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lgm-init-'));
  try {
    return await fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
const init = (cwd, ...args) => execFileSync(process.execPath, [path.join(skillDir, 'init.js'), ...args], { cwd, stdio: 'ignore' });
const read = (dir, file) => fs.readFileSync(path.join(dir, file), 'utf8');
const onDisk = (s) => Buffer.from(s).toString('utf8');
const userText = fc.option(fc.string(), { nil: undefined });

test('init is idempotent, keeps user content and writes every rule file', async () => {
  await fc.assert(
    fc.asyncProperty(userText, userText, fc.boolean(), (agents, claude, forClaude) =>
      inTempDir((dir) => {
        if (agents !== undefined) fs.writeFileSync(path.join(dir, 'AGENTS.md'), agents);
        if (claude !== undefined) fs.writeFileSync(path.join(dir, 'CLAUDE.md'), claude);
        const args = forClaude ? ['--claude'] : [];
        init(dir, ...args);
        const first = read(dir, 'AGENTS.md');
        assert.ok(first.startsWith(onDisk(agents ?? '')));
        assert.ok(first.includes(START) && first.includes(END));

        const hasClaude = claude !== undefined || forClaude;
        assert.strictEqual(fs.existsSync(path.join(dir, 'CLAUDE.md')), hasClaude);
        if (hasClaude) {
          assert.ok(read(dir, 'CLAUDE.md').startsWith(onDisk(claude ?? '')));
          assert.match(read(dir, 'CLAUDE.md'), /^@AGENTS\.md$/m);
        }
        for (const file of fs.readdirSync(path.join(skillDir, 'assets', '.agent_rules'))) {
          assert.strictEqual(read(dir, path.join('.agent_rules', file)),
            read(skillDir, path.join('assets', '.agent_rules', file)));
        }
        const before = [first, hasClaude && read(dir, 'CLAUDE.md')];
        init(dir, ...args);
        assert.deepStrictEqual([read(dir, 'AGENTS.md'), hasClaude && read(dir, 'CLAUDE.md')], before);
      })),
    { numRuns: 25, examples: [[undefined, undefined, true]] },
  );
});

test('init updates only its own block', async () => {
  await fc.assert(
    fc.asyncProperty(fc.string(), fc.string(), fc.string(), (before, stale, after) =>
      inTempDir((dir) => {
        fs.writeFileSync(path.join(dir, 'AGENTS.md'), `${before}${START}${stale}${END}${after}`);
        init(dir);
        const text = read(dir, 'AGENTS.md');
        assert.ok(text.startsWith(onDisk(before) + START));
        assert.ok(text.endsWith(END + onDisk(after)));
        assert.ok(text.includes(read(skillDir, path.join('assets', 'AGENTS.md'))));
      })),
    { numRuns: 25 },
  );
});

test('init leaves a block without an end marker alone', async () => {
  await fc.assert(
    fc.asyncProperty(fc.constantFrom(START, '# AGENTS.md — Entry point (agent-rules)'), fc.string(), (head, rest) =>
      inTempDir((dir) => {
        fs.writeFileSync(path.join(dir, 'AGENTS.md'), `${head}\n${rest}`);
        init(dir);
        assert.strictEqual(read(dir, 'AGENTS.md'), onDisk(`${head}\n${rest}`));
      })),
    { numRuns: 20 },
  );
});
