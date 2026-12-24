#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Thư mục skill mà mỗi agent đọc trong dự án.
const SKILL_DIRS = {
  claude: path.join('.claude', 'skills'),
  cursor: path.join('.agents', 'skills'),
  codex: path.join('.agents', 'skills'),
};
const USAGE = 'Usage: create-agent-rules [--agent ' + Object.keys(SKILL_DIRS).join(',') + ']';

// Kiểm tra tham số trước khi ghi bất cứ file nào.
function parseAgents(args) {
  if (args.length === 0) return Object.keys(SKILL_DIRS);
  if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
    console.log(USAGE);
    process.exit(0);
  }
  let value;
  if (args.length === 2 && args[0] === '--agent') value = args[1];
  else if (args.length === 1 && args[0].startsWith('--agent=')) value = args[0].slice('--agent='.length);

  const agents = (value || '').split(',');
  if (!value || !agents.every((a) => Object.prototype.hasOwnProperty.call(SKILL_DIRS, a))) {
    console.error('Invalid arguments: ' + args.join(' '));
    console.error(USAGE);
    process.exit(1);
  }
  return agents;
}

const agents = parseAgents(process.argv.slice(2));
const cwd = process.cwd();
const templateDir = path.join(__dirname, 'template');

let created = 0;
let appended = 0;
let overwritten = 0;

// ─── 1. AGENTS.md — append nếu đã tồn tại ──────────────────────────────────

const srcAgents = path.join(templateDir, 'AGENTS.md');
const destAgents = path.join(cwd, 'AGENTS.md');

const MARKER = '<!-- @agent-rules:installed -->';
// Bản 1.0.2 cài vào dự án trống không ghi marker: nhận diện bằng tiêu đề.
const LEGACY_HEADING = '# AGENTS.md — Entry point (agent-rules)';

if (fs.existsSync(destAgents)) {
  const existing = fs.readFileSync(destAgents, 'utf8');

  // Đã từng append rồi → skip
  if (existing.includes(MARKER) || existing.includes(LEGACY_HEADING)) {
    console.log('• AGENTS.md — already installed (skipped)');
  } else {
    const incoming = fs.readFileSync(srcAgents, 'utf8');
    const separator =
      '\n\n---\n\n' +
      '## Appended by create-agent-rules — ' +
      new Date().toISOString() +
      '\n';
    fs.appendFileSync(destAgents, separator + MARKER + '\n\n' + incoming);
    appended++;
    console.log('✓ AGENTS.md — appended (existing file preserved)');
  }
} else {
  fs.writeFileSync(destAgents, MARKER + '\n\n' + fs.readFileSync(srcAgents, 'utf8'));
  created++;
  console.log('✓ AGENTS.md — created');
}

// ─── 2. .agent_rules/ — ghi đè file trùng tên ─────────────────────────────

const srcRules = path.join(templateDir, '.agent_rules');
const destRules = path.join(cwd, '.agent_rules');

fs.mkdirSync(destRules, { recursive: true });

const ruleFiles = fs.readdirSync(srcRules);
for (const file of ruleFiles) {
  const src = path.join(srcRules, file);
  const dest = path.join(destRules, file);

  if (fs.statSync(src).isFile()) {
    const existed = fs.existsSync(dest);
    fs.copyFileSync(src, dest);
    if (existed) {
      overwritten++;
    } else {
      created++;
    }
  }
}

console.log('✓ .agent_rules/ — ' + ruleFiles.length + ' files installed');

// ─── 3. Skills — chỉ ghi các thư mục lgm-* của bộ rule ────────────────────

const srcSkills = path.join(templateDir, 'skills');
const skills = fs.readdirSync(srcSkills);

for (const base of new Set(agents.map((a) => SKILL_DIRS[a]))) {
  for (const skill of skills) {
    const dest = path.join(cwd, base, skill, 'SKILL.md');
    const existed = fs.existsSync(dest);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(srcSkills, skill, 'SKILL.md'), dest);
    if (existed) {
      overwritten++;
    } else {
      created++;
    }
  }
  console.log('✓ ' + base + '/ — ' + skills.length + ' skills installed');
}

// ─── 4. Tổng kết ──────────────────────────────────────────────────────────

console.log('');
console.log('create-agent-rules done!');
if (appended > 0) console.log('  AGENTS.md: appended');
if (created > 0) console.log('  Files created: ' + created);
if (overwritten > 0) console.log('  Files overwritten: ' + overwritten);
console.log('');
console.log('Next: đọc AGENTS.md để biết cách dùng bộ rule.');
