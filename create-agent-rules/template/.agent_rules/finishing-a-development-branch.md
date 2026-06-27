---
name: finishing-a-development-branch
description: Dùng khi implementation xong, test pass, cần quyết định merge/PR/giữ/hủy và dọn workspace.
category: git
trigger: Xong plan; sẵn sàng đóng branch hoặc đẩy PR
source_upstream: https://github.com/obra/superpowers/tree/main/skills/finishing-a-development-branch
---

# Finishing a Development Branch

## Khi nào dùng

- Hoàn thành task/plan; tests pass; cần tích hợp hoặc dọn dẹp
- **Thông báo:** "I'm using the finishing-a-development-branch skill..."

## Hard rules (KHÔNG được vi phạm)

- **Không** đưa menu merge/PR nếu **tests đang fail**
- **Option 2 (PR):** **không** `git worktree remove` — user cần workspace để sửa review
- **Discard:** phải gõ xác nhận `discard` (exact)
- `git worktree remove`: **cd** về main repo root trước — **không** chạy từ trong worktree đang xóa
- Chỉ remove worktree **do Superpowers tạo** (dưới `.worktrees/`, `worktrees/`, `~/.config/superpowers/worktrees/`) — harness workspace thì **không** tự remove

## Quy trình

### Step 1 — Verify tests

- Chạy suite dự án — fail → show failure, **STOP**

### Step 2 — Detect environment

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
```

- `GIT_DIR == GIT_COMMON` → menu 4 option
- Worktree + named branch → menu 4
- Detached HEAD → menu **3** (không merge local trong menu chuẩn)

### Step 3 — Base branch

`git merge-base HEAD main` hoặc hỏi partner

### Step 4 — Present options

**Normal / named branch worktree — đúng 4 lựa chọn:**

```text
1. Merge locally về <base>
2. Push + tạo PR
3. Giữ branch (tôi lo sau)
4. Hủy work này
```

**Detached HEAD — 3 lựa chọn** (push branch+PR / giữ / discard) — không thêm lời giải thích dài

### Step 5 — Execute

- Merge local: merge **trước** → verify test trên kết quả → **sau đó** cleanup worktree (step 6) → `git branch -d`
- PR: `git push -u` + `gh pr create` (hoặc URL)
- Discard: confirm typed → cleanup + `git branch -D`

### Step 6 — Cleanup (chỉ option 1 & 4)

```bash
WORKTREE_PATH=$(git rev-parse --show-toplevel)
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
```

Nếu `GIT_DIR == GIT_COMMON`: không có worktree để remove (repo thường). Nếu path worktree thuộc `.worktrees/`, `worktrees/`, hoặc `~/.config/superpowers/worktrees/`:

```bash
MAIN_ROOT=$(git -C "$(git rev-parse --git-common-dir)/.." rev-parse --show-toplevel)
cd "$MAIN_ROOT"
git worktree remove "$WORKTREE_PATH"
git worktree prune
```

## Templates / Checklist

| Option | Cleanup worktree |
|--------|------------------|
| 1 Merge | Yes (sau merge OK) |
| 2 PR | No |
| 3 Keep | No |
| 4 Discard | Yes |

## Red flags — STOP

- Merge khi test fail
- Remove worktree trước khi merge success confirmed
- Xóa harness-owned worktree

## Anti-patterns

| Sai | Đúng |
|-----|------|
| "Bạn muốn làm gì tiếp?" | Present đúng 4/3 option |
| Cleanup sau option 2 | Giữ worktree cho PR iteration |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/finishing-a-development-branch/SKILL.md)
- Worktree setup: [using-git-worktrees.md](using-git-worktrees.md)
- Verify: [verification-before-completion.md](verification-before-completion.md)
