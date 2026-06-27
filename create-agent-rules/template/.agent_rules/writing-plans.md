---
name: writing-plans
description: Dùng khi đã có spec hoặc requirements cho task nhiều bước — trước khi đụng code.
category: workflow
trigger: Đã có spec; cần plan implement chi tiết
source_upstream: https://github.com/obra/superpowers/tree/main/skills/writing-plans
---

# Writing Plans — Kế hoạch triển khai

## Khi nào dùng

- Đã có spec/requirement đủ để chia task
- **Thông báo đầu phiên:** "I'm using the writing-plans skill to create the implementation plan." (hoặc tương đương tiếng Việt ngắn)

## Hard rules (KHÔNG được vi phạm)

- Giả định engineer **không** biết codebase/domain — path file, code, lệnh verify phải **cụ thể**
- **Mỗi bước = 2–5 phút**, một hành động: viết test fail → chạy fail → code tối thiểu → pass → commit
- **Không placeholder:** không TBD/TODO/«thêm validation» nếu không có code — mọi bước đổi code có **khối code thật**

## Quy trình

1. **Scope check:** Nếu spec vẫn gom nhiều subsystem độc lập → đề xuất tách plan/spec trước
2. **Lập cấu trúc file** trước task list: file nào tạo/sửa, trách nhiệm từng file; bám pattern repo hiện có
3. **Lưu plan:** `docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md` (user có thể override → ví dụ `.wiki/plans/`)
4. **Viết task** theo template dưới đây
5. **Self-review:** coverage spec, placeholder scan, consistency tên hàm/type giữa các task

## Templates / Checklist

**Header bắt buộc mọi plan:**

```markdown
# [Feature Name] Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use subagent-driven-development (recommended) or executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** [One sentence]

**Architecture:** [2-3 sentences]

**Tech Stack:** [key libs]

---
```

**Mỗi task — ví dụ cấu trúc:**

````markdown
### Task N: [Component]

**Files:**
- Create: `path/...`
- Modify: `path:lines`
- Test: `tests/...`

- [ ] **Step 1: Write failing test**
```typescript
// actual test code
```
- [ ] **Step 2: Run — expect FAIL** — `npm test ...` / Expected: ...
- [ ] **Step 3: Minimal implementation** — code block
- [ ] **Step 4: Run — expect PASS**
- [ ] **Step 5: Commit** — `git commit -m "..."`
````

**Handoff sau khi lưu plan — hỏi user:**

1. **Subagent-driven (recommended)** — fresh subagent/task + review từng bước  
2. **Inline executing-plans** — batch + checkpoint  

## Red flags — STOP

- Bước mô tả "làm gì" mà **không** có code khi bước đó là code
- "Tương tự Task 3" — phải lặp code (reader có thể đọc lệch thứ tự)
- Type/function chưa định nghĩa ở task trước

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Plan outline là đủ" | Engineer không trong session — cần đủ để chạy không cần đoán |
| "Tôi sẽ fill test sau" | Plan fail — không có failing test code cụ thể |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md)
- Template reviewer: [https://github.com/obra/superpowers/blob/main/skills/writing-plans/plan-document-reviewer-prompt.md](https://github.com/obra/superpowers/blob/main/skills/writing-plans/plan-document-reviewer-prompt.md)
- Thực thi: [subagent-driven-development.md](subagent-driven-development.md) | [executing-plans.md](executing-plans.md)
