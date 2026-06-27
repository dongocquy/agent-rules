---
last_updated: 2026-05-21
source_upstream: https://github.com/obra/superpowers/tree/main/skills/
---

# Bộ chỉ dẫn Superpowers (distilled)

> Rút gọn từ [Superpowers upstream](https://github.com/obra/superpowers) — **tiếng Việt, ngắn gọn, hành động được** trong `.agent_rules/`. Agent đọc **file skill cụ thể** trước khi làm việc; `index.md` chỉ là bản đồ.

---

## 1. Mục đích & nguyên tắc cốt lõi

| Nguyên tắc | Ý nghĩa |
|------------|---------|
| **Không code khi chưa có design** | Mọi thay đổi hành vi/feature đều qua brainstorm + spec được duyệt (xem [brainstorming.md](brainstorming.md)). |
| **TDD — Iron Law** | Không production code khi chưa có test thất bại trước đó ([test-driven-development.md](test-driven-development.md)). |
| **Root cause trước fix** | Không vá triệu chứng; xong Phase 1 điều tra mới được đề xuất sửa ([systematic-debugging.md](systematic-debugging.md)). |
| **Verify trước khi claim done** | Không tuyên bố pass/complete nếu chưa chạy lệnh verify trong message đó ([verification-before-completion.md](verification-before-completion.md)). |
| **Evidence > lời nói** | Log/output/exit code là bằng chứng; không dùng "có lẽ", "chắc pass". |

**Quy ước ngôn ngữ:** insight/checklist tiếng Việt; lệnh shell, code, log, error message giữ **tiếng Anh** như gốc.

---

## 2. Mục lục skill (13)

| Category | Skill | Mô tả ngắn | File |
|----------|-------|------------|------|
| workflow | brainstorming | Trước mọi creative work: làm rõ ý định, thiết kế, duyệt spec | [brainstorming.md](brainstorming.md) |
| workflow | writing-plans | Có spec/requirement nhiều bước → viết plan cắt nhỏ, đủ code & lệnh verify | [writing-plans.md](writing-plans.md) |
| workflow | executing-plans | Thực thi plan (session có checkpoint), không đoán khi bị block | [executing-plans.md](executing-plans.md) |
| workflow | subagent-driven-development | Task độc lập: 1 subagent/task, review 2 giai đoạn, chạy liên tục | [subagent-driven-development.md](subagent-driven-development.md) |
| workflow | dispatching-parallel-agents | 2+ vấn đề độc lập → song song (Cursor: Task tool) | [dispatching-parallel-agents.md](dispatching-parallel-agents.md) |
| testing | test-driven-development | RED → GREEN → REFACTOR; không ngoại lệ (trừ khi partner cho phép) | [test-driven-development.md](test-driven-development.md) |
| verify | verification-before-completion | Trước claim hoàn thành: chạy đủ lệnh, đọc output | [verification-before-completion.md](verification-before-completion.md) |
| debugging | systematic-debugging | Bug/test fail → 4 phase, không fix trước khi hiểu gốc | [systematic-debugging.md](systematic-debugging.md) |
| review | requesting-code-review | Sau task/lớn/trước merge: reviewer có context đủ (SHA, plan) | [requesting-code-review.md](requesting-code-review.md) |
| review | receiving-code-review | Nhận feedback: verify kỹ thuật, không đồng ý giả tạo, push back có lý | [receiving-code-review.md](receiving-code-review.md) |
| git | using-git-worktrees | Cách ly workspace: detect → native tool → fallback git worktree | [using-git-worktrees.md](using-git-worktrees.md) |
| git | finishing-a-development-branch | Xong việc: verify test → menu merge/PR/giữ/hủy → cleanup đúng | [finishing-a-development-branch.md](finishing-a-development-branch.md) |
| meta | writing-skills | Viết/sửa skill: coi như TDD cho tài liệu quy trình | [writing-skills.md](writing-skills.md) |

---

## 3. Luồng workflow chính

```mermaid
flowchart TB
  A[brainstorming] --> B[writing-plans]
  B --> C[using-git-worktrees]
  C --> D[test-driven-development]
  D --> E{Execution}
  E -->|same session + subagents| F[subagent-driven-development]
  E -->|checkpoint / handoff| G[executing-plans]
  F --> H[requesting-code-review]
  G --> H
  H --> I[verification-before-completion]
  I --> J[finishing-a-development-branch]
  D -.->|bug| K[systematic-debugging]
  K --> D
```

**Lệnh gọi song song khi cần:** [dispatching-parallel-agents.md](dispatching-parallel-agents.md) (độc lập, không shared state).

---

## 4. Mapping Claude Code → Cursor

| Claude Code / Codex | Cursor (workspace này) |
|---------------------|------------------------|
| `Skill` / load skill | Đọc file trong [`.agent_rules/`](.) (ưu tiên) hoặc [upstream GitHub](https://github.com/obra/superpowers/tree/main/skills/) / plugin Cursor |
| `Task` (subagent) | Task tool với `subagent_type` phù hợp (`generalPurpose`, `explore`, …) |
| `TodoWrite` | `TodoWrite` |
| `Bash` | `Shell` |

**Ghi chú:** Đường dẫn mặc định trong skill gốc (`docs/superpowers/specs/`, `docs/superpowers/plans/`) có thể override — với PM task, ưu tiên theo [`PM_TASK_GUIDE.md`](PM_TASK_GUIDE.md) (ví dụ `.wiki/specs/`, `.wiki/plans/`).

---

## 5. Cách dùng bộ file này

1. **Bắt đầu phiên:** đọc mục 1–3 ở đây để nhớ gate.
2. **Theo từng việc:** mở đúng `*.md` tương ứng skill.
3. **Chi tiết behavior-shaping:** nếu bị lệch ý, đối chiếu [SKILL gốc trên GitHub](https://github.com/obra/superpowers/tree/main/skills/) (tiếng Anh, đầy đủ).

---

## Liên kết repo

- Task + MCP: [`PM_TASK_GUIDE.md`](PM_TASK_GUIDE.md) — **chỉ khi user yêu cầu**; mặc định bỏ qua (xem [`AGENTS.md`](../AGENTS.md))
- LLM Wiki pattern: [`LLM_WIKI_GUIDE.md`](LLM_WIKI_GUIDE.md)
- Tiêu chuẩn kỹ thuật: [`BASE_RULES.md`](BASE_RULES.md)
- Superpowers upstream: https://github.com/obra/superpowers
