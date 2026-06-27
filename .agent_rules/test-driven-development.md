---
name: test-driven-development
description: Dùng khi implement feature hoặc sửa bug — trước mọi production code.
category: testing
trigger: Feature mới, bugfix, refactor thay đổi hành vi
source_upstream: https://github.com/obra/superpowers/tree/main/skills/test-driven-development
---

# Test-Driven Development (TDD)

## Khi nào dùng

- **Luôn:** feature, bugfix, refactor behavior, đổi contract hành vi
- **Ngoại lệ** (phải hỏi partner): prototype throwaway, generated code, pure config

## Hard rules (KHÔNG được vi phạm)

```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```

- Viết code trước test? **Xóa**, làm lại từ test
- **Không** giữ code làm "reference" / adapt dần — **delete means delete**
- RED: test **phải** chạy và **fail đúng lý do** trước GREEN
- GREEN: code **tối thiểu** để pass — không YAGNI trong bước này

## Quy trình RED → VERIFY RED → GREEN → VERIFY GREEN → REFACTOR

1. **RED:** Một test, một hành vi, tên rõ; ưu tiên assert **real behavior**, tránh test mock
2. **Verify RED:** Chạy test cụ thể — fail đúng kỳ vọng (không error typo)
3. **GREEN:** Implementation nhỏ nhất
4. **Verify GREEN:** Pass + suite sạch (không warning lờ đi nếu policy forbidden)
5. **REFACTOR:** Chỉ sau green — không thêm behavior

## Templates / Checklist

**Trước khi claim xong TDD:**

- [ ] Mọi hàm/method mới có test
- [ ] Đã **thấy** test fail với lý do đúng
- [ ] Code minimal per test
- [ ] Regression: có thể dùng vòng red-green revert fix để chứng minh test bắt lỗi ([verification-before-completion.md](verification-before-completion.md))

**Anti-pattern reference (đọc thêm):** https://github.com/obra/superpowers/blob/main/skills/test-driven-development/testing-anti-patterns.md

## Red flags — STOP và làm lại

- Code trước test / test sau code
- Test pass ngay lần đầu (đang test behavior cũ hoặc sai chỗ)
- Rationalization: "chỉ lần này" / "test sau cũng như nhau"

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Đơn giản không cần test" | Code đơn giản vẫn lỗi — 30s cho test |
| "Manual đã đủ" | Không tái lập được; không regression |
| "Giữ code cũ làm reference" | Bạn sẽ adapt — đó là test-after |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md)
- Verify: [verification-before-completion.md](verification-before-completion.md)
- Bug: [systematic-debugging.md](systematic-debugging.md) → vẫn cần failing test trước fix
