# Spec: `npx create-agent-rules` — Cài đặt agent-rules vào dự án

> **Ngày:** 2026-06-27 · **Trạng thái:** Superseded

> **Superseded (2026-12-25):** tài liệu lịch sử của bản 1.x. Danh sách file và hành vi hiện tại: xem [README](../../README.md).

## 1. Mục tiêu

Cho phép user cài toàn bộ repo `agent-rules` vào dự án hiện tại bằng một lệnh `npx`.

## 2. Hành vi

```bash
npx create-agent-rules
```

| Đích | Đã tồn tại? | Hành vi |
|------|-------------|---------|
| `./AGENTS.md` | Không | Tạo mới từ template |
| `./AGENTS.md` | Có | **Append** vào cuối, kèm separator `---` + timestamp ISO-8601 |
| `./.agent_rules/` | Không | Tạo thư mục, sao chép toàn bộ file |
| `./.agent_rules/<file>.md` | Có | **Ghi đè** bằng phiên bản mới |
| `./.agent_rules/<file>.md` | Không | Tạo mới |

Lý do khác biệt AGENTS.md vs .agent_rules/: AGENTS.md là file entry point — user có thể đã có nội dung riêng (hướng dẫn dự án, activity log), cần append để bảo toàn. `.agent_rules/` là rule chi tiết — luôn muốn bản mới nhất từ upstream.

## 3. Cấu trúc package

```
create-agent-rules/
├── package.json
├── index.js              # Entry point, 0 dependency
└── template/             # Bản sao của repo agent-rules
    ├── AGENTS.md
    └── .agent_rules/
        ├── BASE_RULES.md
        ├── LLM_WIKI_GUIDE.md
        ├── PM_TASK_GUIDE.md
        ├── index.md
        ├── brainstorming.md
        ├── writing-plans.md
        ├── executing-plans.md
        ├── subagent-driven-development.md
        ├── dispatching-parallel-agents.md
        ├── test-driven-development.md
        ├── verification-before-completion.md
        ├── systematic-debugging.md
        ├── requesting-code-review.md
        ├── receiving-code-review.md
        ├── using-git-worktrees.md
        ├── finishing-a-development-branch.md
        └── writing-skills.md
```

## 4. Logic `index.js`

```
1. Xác định cwd = process.cwd()
2. Copy AGENTS.md:
   - Nếu chưa có → copy nguyên file
   - Nếu đã có → append với separator + timestamp
3. Copy .agent_rules/:
   - Tạo thư mục nếu chưa có
   - Duyệt toàn bộ file trong template/.agent_rules/
   - Ghi đè từng file (không kiểm tra tồn tại)
4. In kết quả từng bước ra stdout
```

## 5. Kỹ thuật

- Plain Node.js (không dependency, không build step)
- Dùng `fs`, `path` từ stdlib
- Package name: `create-agent-rules`
- `bin: "./index.js"` trong package.json
- Publish lên npm registry

## 6. Sửa nhận dạng repo (đi kèm)

6 vị trí `agent-pm` → `agent-rules`:

| File | Dòng | Nội dung |
|------|------|----------|
| `AGENTS.md` | 5 | `Repo **agent-pm**` → `Repo **agent-rules**` |
| `BASE_RULES.md` | 3 | `workspace agent-pm` → `workspace agent-rules` |
| `PM_TASK_GUIDE.md` | 155 | `AGENTS.md này (agent-pm)` → `AGENTS.md này (agent-rules)` |
| `PM_TASK_GUIDE.md` | 270 | `workspace agent-pm` → `workspace agent-rules` |
| `PM_TASK_GUIDE.md` | 360 | `Skill path (agent-pm)` → `Skill path (agent-rules)` |
| `PM_TASK_GUIDE.md` | 364 | `AGENTS.md này (agent-pm)` → `AGENTS.md này (agent-rules)` |

## 7. Self-Review

- [x] Không placeholder / TODO / incomplete section
- [x] Không mâu thuẫn giữa các section
- [x] Scope vừa đủ — 1 package, không cần decomposition
- [x] Không ambiguity: mỗi điều kiện đều có hành vi xác định
