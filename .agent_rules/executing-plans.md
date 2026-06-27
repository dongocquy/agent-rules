---
name: executing-plans
description: Dùng khi có implementation plan bằng văn bản cần thực hiện (session riêng hoặc với checkpoint), với review giữa các đợt.
category: workflow
trigger: Đã có file plan; không dùng subagent-driven trong cùng session
source_upstream: https://github.com/obra/superpowers/tree/main/skills/executing-plans
---

# Executing Plans — Thực thi kế hoạch có checkpoint

## Khi nào dùng

- Đã có plan file; muốn thực thi **theo batch** hoặc session tách, có điểm dừng review
- **Thông báo:** "I'm using the executing-plans skill to implement this plan."
- **Lưu ý:** Nếu môi trường có subagent mạnh, cân nhắc [subagent-driven-development.md](subagent-driven-development.md) thay cho skill này

## Hard rules (KHÔNG được vi phạm)

- Đọc plan **phê bình trước** — có vấn đề thì hỏi partner **trước** khi chạy
- Làm **đúng từng bước** plan; không bỏ qua bước verify
- **STOP** khi blocker / verify fail lặp / không hiểu — không đoán
- **Không** implement trên `main`/`master` nếu partner **chưa** đồng ý rõ ràng

## Quy trình

1. **Load & review plan** — đọc file, ghi nhận câu hỏi/lo ngại
2. **TodoWrite** — map các task từ plan
3. **Với mỗi task:** `in_progress` → làm từng step → chạy verify như plan → `completed`
4. **Sau mọi task + verify:** bắt buộc [finishing-a-development-branch.md](finishing-a-development-branch.md)

```mermaid
flowchart TB
  A[Read plan critically] --> B{Concerns?}
  B -->|yes| C[Ask partner]
  B -->|no| D[Execute tasks + verify]
  D --> E[finishing-a-development-branch]
```

## Templates / Checklist

**Dừng và hỏi khi:**

- Thiếu dependency / test fail / chỉ dẫn mơ hồ
- Plan có lỗ hổng **chặn** bắt đầu

**Quay lại bước review khi:**

- Partner cập nhật plan / cần đổi approach

## Red flags — STOP

- Bỏ qua verification
- Đoán khi bị block
- Merge/commit trên main khi chưa được phép

## Anti-patterns

| Lý do | Thực tế |
|-------|---------|
| "Lệnh verify tốn thời gian" | Bỏ verify = claim giả (xem [verification-before-completion.md](verification-before-completion.md)) |
| "Sửa nhanh rồi khớp plan sau" | Vi phạm follow-plan-exactly |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/executing-plans/SKILL.md)
- Worktree: [using-git-worktrees.md](using-git-worktrees.md)
- Kết thúc: [finishing-a-development-branch.md](finishing-a-development-branch.md)
- So sánh: [subagent-driven-development.md](subagent-driven-development.md)
