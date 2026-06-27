---
name: requesting-code-review
description: Dùng khi hoàn thành task, feature lớn, hoặc trước merge — để bắt lỗi sớm với reviewer có context đúng.
category: review
trigger: Sau mỗi task (subagent flow); trước merge main; khi cần góc nhìn mới
source_upstream: https://github.com/obra/superpowers/tree/main/skills/requesting-code-review
---

# Requesting Code Review

## Khi nào dùng

- **Bắt buộc:** sau **mỗi** task trong subagent-driven; feature lớn xong; trước merge `main`
- **Hữu ích:** bí; trước refactor lớn; sau bug phức tạp

## Hard rules (KHÔNG được vi phạm)

- Reviewer nhận **context được chọn** — **không** dump cả session history
- **Critical** → fix ngay; **Important** → fix trước khi tiếp; **Minor** → ghi backlog có chủ đích
- Reviewer sai → **push back** có lý kỹ thuật + test/code chứng minh

## Quy trình

1. Lấy SHA:

```bash
BASE_SHA=$(git rev-parse HEAD~1)  # hoặc origin/main
HEAD_SHA=$(git rev-parse HEAD)
```

2. Dispatch reviewer (Cursor: Task `code-reviewer` hoặc template) với placeholders:
   - `{DESCRIPTION}` — tóm tắt đã làm
   - `{PLAN_OR_REQUIREMENTS}` — link plan/spec
   - `{BASE_SHA}`, `{HEAD_SHA}`

3. Template file gốc: https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/code-reviewer.md

## Templates / Checklist

**Sau review:**

- Critical — không tiếp tục đến khi xử lý
- Important — không next task đến khi xử lý (trừ khi partner override có ghi nhận)

## Red flags — STOP

- Skip vì "đơn giản"
- Bỏ qua Critical
- Cãi vô lý khi feedback đúng kỹ thuật

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Sẽ review khi xong hết PR" | Lỗi chồng lên lỗi — review sớm, review thường |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md)
- Template: [https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/code-reviewer.md](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/code-reviewer.md)
- Nhận feedback: [receiving-code-review.md](receiving-code-review.md)
