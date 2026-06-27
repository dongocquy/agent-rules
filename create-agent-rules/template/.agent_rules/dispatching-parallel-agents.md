---
name: dispatching-parallel-agents
description: Dùng khi có 2+ tác vụ độc lập, không shared state, không phụ thuộc tuần tự.
category: workflow
trigger: Nhiều failure độc lập (file test khác nhau, subsystem khác nhau)
source_upstream: https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents
---

# Dispatching Parallel Agents — Nhiều agent song song

## Khi nào dùng

- **3+** test file fail với **nguyên nhân gốc khác nhau**
- Nhiều subsystem hỏng **độc lập**
- Mỗi điều tra **không** cần context từ cái kia
- **Không** shared state / không cùng chỉnh một file (trừ khi đã tách rõ)

**Không dùng khi:** fail liên quan (fix cái này có thể sửa cái kia); cần toàn cục hệ thống; chưa biết broken ở đâu (explore trước).

## Hard rules (KHÔNG được vi phạm)

- **Một agent = một domain/issue** — scope hẹp, output bắt buộc có summary
- Context prompt **self-contained** — không trông chờ "nhớ session trước"
- Sau khi trả về: **đọc từng summary**, check **conflict**, chạy **full suite**

## Quy trình

1. **Gom domain độc lập** (theo file/subsystem/triệu chứng)
2. **Prompt mỗi agent:** scope + goal + constraints + format output mong muốn
3. **Dispatch song song** (Claude: `Task`; Cursor: Task tool với nhiều lệnh parallel theo policy)
4. **Hợp nhất:** review, resolve conflict, `npm test` / suite đầy đủ

## Templates / Checklist

**Cấu trúc prompt tốt:**

```markdown
## Scope
Một file / một nhóm test: `src/.../foo.test.ts`

## Goal
Làm các test sau PASS: [liệt kê tên test]

## Constraints
- Không đổi behavior ngoài phạm vi (hoặc: chỉ sửa test nếu expectation sai)
- Không refactor lan rộng

## Return
- Root cause (1–3 câu)
- Files đã sửa
- Lệnh verify đã chạy + kết quả
```

## Red flags — STOP

- Một prompt "fix hết test" — quá rộng
- Không dán error message / tên test — agent mất phương hướng
- Song song khi cùng sửa một file — conflict

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Song song cho nhanh" nhưng cùng root cause | Lãng phí; gộp một điều tra |
| Không chạy full suite sau merge agent | Regression giữa các fix |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/dispatching-parallel-agents/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/dispatching-parallel-agents/SKILL.md)
- Debug sâu một issue: [systematic-debugging.md](systematic-debugging.md)
