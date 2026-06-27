---
name: subagent-driven-development
description: Dùng khi thực thi implementation plan với các task độc lập trong cùng phiên.
category: workflow
trigger: Có plan; task độc lập; làm trong cùng session; có khả năng dispatch subagent/reviewer
source_upstream: https://github.com/obra/superpowers/tree/main/skills/subagent-driven-development
---

# Subagent-Driven Development

## Khi nào dùng

- Có implementation plan; các task **hầu hết độc lập**
- Giữ **cùng session** — không handoff sang session khác
- **Một subagent/task** + **hai giai đoạn review** mỗi task: (1) spec compliance (2) code quality

**vs executing-plans:** session khác / checkpoint — dùng [executing-plans.md](executing-plans.md)

## Hard rules (KHÔNG được vi phạm)

- **Continuous execution:** Không hỏi "có tiếp tục không?" giữa các task. Chỉ dừng khi: BLOCKED không gỡ được, ambiguity chặn tiến độ, hoặc **hết task**
- **Không** cho subagent đọc file plan — **paste full text task** + context
- **Thứ tự review:** Spec reviewer **✅ trước** khi mở code quality review — **không** đảo
- **Không** chạy **song song** nhiều implementer trên cùng repo (conflict)
- **Không** skip review; có issue → implementer sửa → review lại — không "đủ gần"

## Quy trình

1. Đọc plan **một lần** — extract **toàn bộ** task + context
2. **TodoWrite** cho tất cả task
3. **Mỗi task:**
   - Dispatch implementer (template: `implementer-prompt.md`)
   - Trạng thái: DONE → spec review | NEEDS_CONTEXT → cấp context rồi dispatch lại | BLOCKED → xử lý theo mục dưới | DONE_WITH_CONCERNS → đọc concerns, quyết correctness trước review
   - Spec reviewer (`spec-reviewer-prompt.md`) — loop đến ✅
   - Code quality reviewer (`code-quality-reviewer-prompt.md`) — loop đến ✅
   - Đánh dấu task xong
4. **Sau mọi task:** optional final reviewer toàn bộ
5. **finishing-a-development-branch** — bắt buộc

**Model:** task cơ khí 1–2 file → model nhanh/rẻ; phán đoán kiến trúc → model mạnh nhất.

## Templates / Checklist

**Xử lý BLOCKED:**

1. Context thiếu → bổ sung + dispatch lại (cùng hoặc model mạnh hơn)
2. Task quá lớn → tách task
3. Plan sai → escalate partner

**Prompt templates (repo gốc):**

- https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/implementer-prompt.md
- `spec-reviewer-prompt.md`
- `code-quality-reviewer-prompt.md`

## Red flags — STOP

- Implement trên `main`/`master` không có consent
- Bỏ spec review hoặc code quality review
- Dispatch nhiều implementer song song
- Code quality **trước** spec ✅
- Chuyển task khi review còn open issues

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Subagent tự đọc plan" | Làm ô nhiễm context / bỏ sót — controller cung cấp đủ text |
| "Self-review đủ thay reviewer" | Cần cả hai reviewer |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md)
- Review template: [code-reviewer.md](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/code-reviewer.md)
- TDD cho subagent: [test-driven-development.md](test-driven-development.md)
- Git: [using-git-worktrees.md](using-git-worktrees.md) | Kết thúc: [finishing-a-development-branch.md](finishing-a-development-branch.md)
