---
name: brainstorming
description: Bắt buộc dùng trước mọi creative work — tạo feature, component, chức năng mới, hoặc sửa behavior. Làm rõ ý định, yêu cầu và thiết kế trước khi implement.
category: workflow
trigger: Bất kỳ thay đổi behavior/feature; mọi độ phức tạp (kể cả "nhỏ")
source_upstream: https://github.com/obra/superpowers/tree/main/skills/brainstorming
---

# Brainstorming — Từ ý tưởng đến thiết kế

## Khi nào dùng

- Feature/component/behavior mới hoặc thay đổi hành vi
- **Mọi** mức độ — kể cả todo list, utility một hàm, đổi config (vì giả định chưa kiểm tra gây lãng phí)

## Hard rules (KHÔNG được vi phạm)

- **HARD-GATE:** Không gọi skill implement, **không viết code**, không scaffold, không hành động implement **cho đến khi** đã trình bày thiết kế và user **duyệt**. Áp dụng mọi project.
- **Skill duy nhất sau brainstorm:** `writing-plans` — không gọi skill implement khác sau brainstorming.

## Quy trình

1. **Khám phá context** — file, docs, commit gần đây
2. **Visual companion** (nếu sắp có câu hỏi mang tính **hình ảnh**) — **một message riêng**, chỉ lời mời dùng companion, không trộn câu hỏi khác; chờ trả lời
3. **Hỏi làm rõ** — **một câu mỗi message**; ưu tiên trắc nghiệm
4. **Đề xuất 2–3 hướng** + trade-off + đề xuất của bạn
5. **Trình bày thiết kế** theo từng section (phù hợp độ phức tạp); **hỏi duyệt sau mỗi section**
6. **Viết design doc** vào `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` (hoặc path user chỉ định / `.wiki/specs/` theo dự án) — **commit**
7. **Spec self-review:** placeholder, mâu thuẫn nội bộ, scope, ambiguity — sửa inline
8. **User review gate:** Nhờ user đọc file spec trước khi plan
9. **Chuyển tiếp:** gọi **writing-plans**

```mermaid
flowchart LR
  A[Context] --> B{Visual questions?}
  B -->|yes| C[Offer Visual Companion only]
  C --> D[Questions one-by-one]
  B -->|no| D
  D --> E[2-3 approaches]
  E --> F[Design sections + approval]
  F --> G[Write spec + commit]
  G --> H[Self-review]
  H --> I[User approves spec]
  I --> J[writing-plans]
```

## Templates / Checklist

**Sau khi viết spec — self-review:**

1. Placeholder scan: TBD, TODO, section trống
2. Consistency: architecture vs feature có mâu thuẫn?
3. Scope: đủ nhỏ cho **một** implementation plan?
4. Ambiguity: requirement nào có 2 cách hiểu → chọn một và ghi rõ

**Template mời review user:**

```text
Spec đã commit tại `<path>`. Hãy xem và cho biết có chỉnh sửa trước khi viết implementation plan.
```

## Red flags — STOP và làm lại

- Viết/scaffold code trước khi có design đã duyệt
- Gọi skill khác ngoài `writing-plans` sau bước brainstorm
- Nhét "offer visual companion" cùng message với câu hỏi khác

## Anti-patterns

| Lý do / Biện minh | Thực tế |
|-------------------|---------|
| "Quá đơn giản" | Bug nhiều nhất ở chỗ không kiểm tra giả định — design có thể vài câu nhưng vẫn phải có và được duyệt |
| "Tôi đã hiểu trong đầu" | Phải thành văn bản + user đọc spec |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)
- Chi tiết visual companion: [https://github.com/obra/superpowers/blob/main/skills/brainstorming/visual-companion.md](https://github.com/obra/superpowers/blob/main/skills/brainstorming/visual-companion.md)
- Tiếp theo: [writing-plans.md](writing-plans.md)
