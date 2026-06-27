---
name: systematic-debugging
description: Dùng khi gặp bug, test fail, hoặc hành vi không mong đợi — trước khi đề xuất fix.
category: debugging
trigger: Mọi issue kỹ thuật; đặc biệt khi áp lực thời gian hoặc "fix nhanh" tưởng hiển nhiên
source_upstream: https://github.com/obra/superpowers/tree/main/skills/systematic-debugging
---

# Systematic Debugging — 4 phase

## Khi nào dùng

- Test fail, production bug, build fail, flaky, performance, integration
- **Đặc biệt** khi: gấp / fix "một phát" / đã thử vài fix mà không xong

## Hard rules (KHÔNG được vi phạm)

```
NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST
```

Chưa xong **Phase 1** → **không** propose fix đầu tiên.

## Quy trình — Four phases

### Phase 1 — Root cause investigation (BEFORE any fix)

1. Đọc **đầy đủ** error, warning, stack trace (line, path, code)
2. **Reproduce** ổn định — không reproduce được → thu thập dữ liệu, không đoán
3. **Recent changes** — git diff, dependency, config, env
4. **Multi-component:** trước khi fix, thêm **instrumentation** tại ranh giới layer — log in/out, **một lần chạy** để biết **layer nào** hỏng
5. **Trace data flow** — lỗi sâu stack: trace ngược về nguồn; fix ở **source** không phải symptom

→ Kỹ thuật bổ sung trong repo: `root-cause-tracing.md`, `defense-in-depth.md`, `condition-based-waiting.md` (thư mục skill gốc)

### Phase 2 — Pattern analysis

- Tìm **working example** tương tự trong repo
- So sánh **từng khác biệt nhỏ**
- Liệt kê dependency / assumption

### Phase 3 — Hypothesis & test

- **Một** hypothesis cụ thể tại một thời điểm
- Thay đổi **nhỏ nhất** để kiểm tra
- Không → hypothesis **mới**, không chồng nhiều fix

### Phase 4 — Implementation

1. **Failing test** / repro nhỏ nhất (ưu tiên automated) — dùng [test-driven-development.md](test-driven-development.md)
2. **Một** fix đúng root cause — không "tiện refactor"
3. Verify: pass + không phá test khác
4. **≥3 fix thất bại:** STOP — cân nhắc **architecture broken** (không fix lần 4 mà không thảo luận)

## Templates / Checklist

| Phase | Done when |
|-------|-----------|
| 1 | Biết **what** + **why** (không chỉ symptom) |
| 2 | Liệt kê diff working vs broken |
| 3 | Hypothesis confirmed hoặc thay |
| 4 | Test chứng minh fix + không regression |

## Red flags — STOP, quay Phase 1

- "Quick fix rồi investigate sau"
- Đoán "probably X"
- Nhiều thay đổi một lần rồi run test
- List fixes **trước** khi trace data flow
- **≥3** fix fail — question architecture

## Anti-patterns

| Biện minh | Thực tế |
|-----------|---------|
| "Đơn giản không cần process" | Simple bug vẫn có root cause — process nhanh |
| "Emergency" | Systematic nhanh hơn guess loop |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md)
- TDD: [test-driven-development.md](test-driven-development.md)
- Verify: [verification-before-completion.md](verification-before-completion.md)
