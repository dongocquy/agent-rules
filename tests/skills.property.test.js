'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const fc = require('fast-check');

const root = path.join(__dirname, '..');
const installer = path.join(root, 'lgm-skills', 'index.js');
const SKILLS = ['lgm-delete', 'lgm-design', 'lgm-enforce', 'lgm-features', 'lgm-fix', 'lgm-init', 'lgm-invariant', 'lgm-perf', 'lgm-review', 'lgm-wiki'];
const DIRS = { claude: '.claude/skills', cursor: '.agents/skills', codex: '.agents/skills' };
const AGENTS = Object.keys(DIRS);

const install = (cwd, args) => spawnSync(process.execPath, [installer, ...args], { cwd, encoding: 'utf8' });

function inTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lgm-'));
  try {
    return fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function snapshot(dir, base = dir) {
  const out = {};
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) Object.assign(out, snapshot(full, base));
    else out[path.relative(base, full)] = fs.readFileSync(full, 'utf8');
  }
  return out;
}

// Property: for any choice of agents, exactly their skill directories receive
// every skill, reinstalling changes nothing and other skills are left alone.
test('skills land only in the directories of the chosen agents', async () => {
  await fc.assert(
    fc.property(
      fc.option(fc.subarray(AGENTS, { minLength: 1 }), { nil: undefined }),
      fc.boolean(),
      (agents, equalsForm) => {
        inTempDir((dir) => {
          const own = path.join(dir, '.claude', 'skills', 'mine', 'SKILL.md');
          fs.mkdirSync(path.dirname(own), { recursive: true });
          fs.writeFileSync(own, 'mine');
          const value = agents && agents.join(',');
          const args = !agents ? [] : equalsForm ? [`--agent=${value}`] : ['--agent', value];

          assert.strictEqual(install(dir, args).status, 0);
          const first = snapshot(dir);
          const wanted = new Set((agents ?? AGENTS).map((a) => DIRS[a]));
          for (const base of new Set(Object.values(DIRS))) {
            for (const skill of SKILLS) {
              const file = path.join(base, skill, 'SKILL.md');
              const source = path.join(root, 'lgm-skills', 'template', 'skills', skill, 'SKILL.md');
              assert.strictEqual(first[file], wanted.has(base) ? fs.readFileSync(source, 'utf8') : undefined, file);
            }
          }
          assert.strictEqual(fs.readFileSync(own, 'utf8'), 'mine');
          assert.strictEqual(install(dir, args).status, 0);
          assert.deepStrictEqual(snapshot(dir), first);
        });
      },
    ),
    { numRuns: 20, examples: [[undefined, false]] },
  );
});

test('unknown arguments fail without writing anything', async () => {
  await fc.assert(
    fc.property(
      fc.stringMatching(/^[a-z]{1,8}$/).filter((s) => !AGENTS.includes(s)),
      fc.constantFrom((s) => ['--agent', s], (s) => ['--agent', `claude,${s}`], (s) => [`--${s}x`], () => ['--agent']),
      (word, makeArgs) => {
        inTempDir((dir) => {
          assert.notStrictEqual(install(dir, makeArgs(word)).status, 0);
          assert.deepStrictEqual(fs.readdirSync(dir), []);
        });
      },
    ),
    { numRuns: 20 },
  );
});

test('every skill is well formed and only cites rules that exist', () => {
  assert.deepStrictEqual(fs.readdirSync(path.join(root, 'skills')).sort(), SKILLS);
  const rules = fs.readFileSync(path.join(root, '.agent_rules', 'BASE_RULES.md'), 'utf8');
  for (const skill of SKILLS) {
    const text = fs.readFileSync(path.join(root, 'skills', skill, 'SKILL.md'), 'utf8');
    const head = text.match(/^---\nname: (.+)\ndescription: (.+)\n(?:disable-model-invocation: true\n)?---\n/);
    assert.ok(head, `${skill}: frontmatter`);
    assert.strictEqual(head[1], skill);
    assert.ok(head[2].length <= 1024 && !head[2].includes(': '), `${skill}: description`);
    for (const [, section] of text.matchAll(/BASE_RULES(?:\.md)?`? §(\d+(?:\.\d+)?)/g)) {
      assert.ok(new RegExp(`^(##|###) ${section}[. ]|^- ${section} |^\\| ${section} \\|`, 'm').test(rules), `${skill}: §${section}`);
    }
    for (const [, ref] of text.matchAll(/`(\.agent_rules\/[A-Z_]+\.md)`/g)) {
      assert.ok(fs.existsSync(path.join(root, ref)), `${skill}: ${ref}`);
    }
  }
});

test('every guide section a wiki skill cites exists in the guide', () => {
  const skill = fs.readFileSync(path.join(root, 'skills', 'lgm-wiki', 'SKILL.md'), 'utf8');
  const guide = fs.readFileSync(path.join(root, '.agent_rules', 'LLM_WIKI_GUIDE.md'), 'utf8');
  const cited = [...skill.matchAll(/(?<!BASE_RULES )§(\d+)/g)].map((m) => m[1]);
  assert.deepStrictEqual([...new Set(cited)].sort(), ['4', '5', '7', '8']);
  for (const section of cited) assert.match(guide, new RegExp(`^## ${section}\\.`, 'm'));
});

// A bare command must have a defined behaviour and every run must end in a report.
test('every skill defines its no-argument behaviour and a report', () => {
  for (const skill of SKILLS) {
    const text = fs.readFileSync(path.join(root, 'skills', skill, 'SKILL.md'), 'utf8');
    assert.match(text, /\*\*Không có đối số:\*\*|Không có thì xét lần lượt/, `${skill}: no-argument`);
    assert.match(text, /Báo cáo/, `${skill}: report`);
  }
});

// Skills must work before lgm-init: each rule file they cite has a bundled copy.
test('every cited rule file has a fallback inside lgm-init', () => {
  const shipped = path.join(root, 'lgm-skills', 'template', 'skills');
  for (const skill of SKILLS.filter((s) => s !== 'lgm-init')) {
    const text = fs.readFileSync(path.join(shipped, skill, 'SKILL.md'), 'utf8');
    for (const [, file] of text.matchAll(/`\.agent_rules\/([A-Z_]+\.md)`/g)) {
      const fallback = `../lgm-init/assets/.agent_rules/${file}`;
      assert.ok(text.includes(`\`${fallback}\``), `${skill}: no fallback for ${file}`);
      assert.ok(fs.existsSync(path.join(shipped, skill, fallback)), `${skill}: ${fallback}`);
    }
  }
});

// --global writes to the home directory and leaves the current project alone.
test('global install writes only under the home directory', async () => {
  await fc.assert(
    fc.asyncProperty(
      fc.option(fc.subarray(AGENTS, { minLength: 1 }), { nil: undefined }),
      fc.constantFrom('--global', '-g'),
      fc.boolean(),
      async (agents, flag, flagFirst) => {
        inTempDir((project) => inTempDir((home) => {
          const choice = agents ? ['--agent', agents.join(',')] : [];
          const args = flagFirst ? [flag, ...choice] : [...choice, flag];
          const env = { ...process.env, HOME: home, USERPROFILE: home };
          const run = spawnSync(process.execPath, [installer, ...args], { cwd: project, env });
          assert.strictEqual(run.status, 0);
          assert.deepStrictEqual(fs.readdirSync(project), []);
          const wanted = new Set((agents ?? AGENTS).map((a) => DIRS[a]));
          for (const base of new Set(Object.values(DIRS))) {
            assert.strictEqual(fs.existsSync(path.join(home, base, 'lgm-init', 'init.js')), wanted.has(base), base);
          }
        }));
      },
    ),
    { numRuns: 12, examples: [[undefined, '--global', false]] },
  );
});
