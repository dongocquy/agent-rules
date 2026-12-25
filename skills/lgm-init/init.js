#!/usr/bin/env node
'use strict';
// Tạo hoặc cập nhật rule trong thư mục hiện tại. Chạy lại nhiều lần vẫn an toàn.
const fs = require('fs');
const path = require('path');

const START = '<!-- @agent-rules:installed -->';
const END = '<!-- @agent-rules:end -->';
const LEGACY_HEADING = '# AGENTS.md — Entry point (agent-rules)';

const assets = path.join(__dirname, 'assets');
const cwd = process.cwd();
const readIfExists = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : undefined);
const join = (existing, addition) =>
  existing ? existing + (existing.endsWith('\n') ? '\n' : '\n\n') + addition : addition;

function write(name, next, current) {
  if (next === current) return console.log('• ' + name + ' — không đổi');
  fs.writeFileSync(path.join(cwd, name), next);
  console.log('✓ ' + name + (current === undefined ? ' — đã tạo' : ' — đã cập nhật'));
}

// ─── AGENTS.md: chỉ quản lý khối nằm giữa START và END ────────────────────
function initAgents() {
  const block = START + '\n\n' + fs.readFileSync(path.join(assets, 'AGENTS.md'), 'utf8') + '\n' + END;
  const current = readIfExists(path.join(cwd, 'AGENTS.md'));
  if (current === undefined) return write('AGENTS.md', block + '\n', current);

  const start = current.indexOf(START);
  const end = start === -1 ? -1 : current.indexOf(END, start);
  if (end !== -1) {
    return write('AGENTS.md', current.slice(0, start) + block + current.slice(end + END.length), current);
  }
  if (start !== -1 || current.includes(LEGACY_HEADING)) {
    console.log('! AGENTS.md — có bộ rule bản cũ (không có dấu kết thúc). Xoá phần đó rồi chạy lại.');
    return;
  }
  write('AGENTS.md', join(current, block + '\n'), current);
}

// ─── CLAUDE.md: Claude Code cần import AGENTS.md ──────────────────────────
function initClaude(forced) {
  const current = readIfExists(path.join(cwd, 'CLAUDE.md'));
  if (current === undefined && !forced) return;
  if (current !== undefined && /^@AGENTS\.md\s*$/m.test(current)) return write('CLAUDE.md', current, current);
  write('CLAUDE.md', join(current, '@AGENTS.md\n'), current);
}

// ─── .agent_rules/: luôn là bản mới nhất ──────────────────────────────────
function initRules() {
  const source = path.join(assets, '.agent_rules');
  fs.mkdirSync(path.join(cwd, '.agent_rules'), { recursive: true });
  for (const file of fs.readdirSync(source)) {
    const name = path.join('.agent_rules', file);
    write(name, fs.readFileSync(path.join(source, file), 'utf8'), readIfExists(path.join(cwd, name)));
  }
}

initRules();
initAgents();
initClaude(process.argv.includes('--claude'));
