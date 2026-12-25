#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Thư mục skill mà mỗi agent đọc trong dự án.
const SKILL_DIRS = {
  claude: path.join('.claude', 'skills'),
  cursor: path.join('.agents', 'skills'),
  codex: path.join('.agents', 'skills'),
};
const USAGE = 'Usage: lgm-skills [--agent ' + Object.keys(SKILL_DIRS).join(',') + '] [--global]';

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

const args = process.argv.slice(2);
const isGlobalFlag = (a) => a === '--global' || a === '-g';
const global = args.some(isGlobalFlag);
const agents = parseAgents(args.filter((a) => !isGlobalFlag(a)));
const root = global ? require('os').homedir() : process.cwd();
const srcSkills = path.join(__dirname, 'template', 'skills');

// Chỉ ghi vào các thư mục lgm-* của bộ skill.
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

const skills = fs.readdirSync(srcSkills);
for (const base of new Set(agents.map((a) => SKILL_DIRS[a]))) {
  for (const skill of skills) copyDir(path.join(srcSkills, skill), path.join(root, base, skill));
  console.log('✓ ' + (global ? '~/' : '') + base + '/ — ' + skills.length + ' skills installed');
}

console.log('');
console.log('Next: mở lại agent, rồi gọi lgm-init trong dự án để tạo AGENTS.md và .agent_rules/.');
