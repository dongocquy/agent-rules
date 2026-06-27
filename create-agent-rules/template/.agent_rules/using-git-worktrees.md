---
name: using-git-worktrees
description: Dùng khi bắt đầu feature cần tách khỏi workspace hiện tại hoặc trước khi thực thi plan — đảm bảo workspace cô lập (native tool hoặc git worktree).
category: git
trigger: Feature mới; trước execute plan; user muốn không đụng nhánh đang làm
source_upstream: https://github.com/obra/superpowers/tree/main/skills/using-git-worktrees
---

# Using Git Worktrees — Workspace cô lập

## Khi nào dùng

- Bắt đầu implement có risk ảnh hưởng branch hiện tại
- **Thông báo:** "I'm using the using-git-worktrees skill..."

## Hard rules (KHÔNG được vi phạm)

**Thứ tự ưu tiên:** Detect sẵn có → **native** worktree tool của nền tảng → **chỉ khi không có** mới `git worktree add` (fallback)

- **Step 0:** Luôn detect — nếu `GIT_DIR != GIT_COMMON` **và không phải submodule** → đã trong worktree → **không** tạo thêm
- Submodule: `git rev-parse --show-superproject-working-tree` → coi như repo thường, không kết luận nhầm "đã isolate"

## Quy trình

### Step 0 — Detect

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
```

- `GIT_DIR != GIT_COMMON` + không submodule → skip create → setup + baseline test

### Step 1 — Tạo workspace

- **1a:** Có tool native (`EnterWorktree`, …) → dùng **chỉ** nó
- **1b fallback:** `git worktree add` — chọn thư mục:
  1. User đã chỉ định trong instruction
  2. `.worktrees/` hoặc `worktrees/` đã có (ưu tiên `.worktrees`)
  3. `~/.config/superpowers/worktrees/<project>`
  4. Mặc định `.worktrees/` tại root

**Project-local:** `git check-ignore -q .worktrees` — **phải** ignored trước khi tạo (nếu không → thêm `.gitignore` + commit)

```bash
git worktree add "$path" -b "$BRANCH_NAME"
```

Sandbox deny → báo user, làm việc tại cwd hiện tại.

### Step 3 — Setup

`npm install` / `cargo build` / `pip` / … tự detect

### Step 4 — Baseline

Chạy test suite — fail → báo + hỏi có proceed không

## Templates / Checklist

| Tình huống | Hành động |
|------------|-----------|
| Đã trong linked worktree | Không tạo mới |
| Có native tool | Không dùng git fallback |
| `.worktrees` chưa ignore | Fix .gitignore trước |

## Red flags — STOP

- Tạo worktree khi Step 0 đã isolate
- Dùng `git worktree add` khi đã có EnterWorktree/native
- Bỏ verify baseline test

## Anti-patterns

| Sai | Fix |
|-----|-----|
| Nested worktree | Luôn Step 0 |
| Commit nhầm nội dung worktree | `git check-ignore` |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/using-git-worktrees/SKILL.md)
- Kết thúc: [finishing-a-development-branch.md](finishing-a-development-branch.md)
