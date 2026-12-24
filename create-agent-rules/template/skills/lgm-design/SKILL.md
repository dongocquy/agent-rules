---
name: lgm-design
description: Tạo, cập nhật hoặc rà DESIGN.md và UI theo design token. Dùng khi làm giao diện hoặc user nhắc tới design system.
---

# DESIGN.md

Đọc `.agent_rules/DESIGN_MD_GUIDE.md` trước.

1. Chưa có `DESIGN.md`: dự án mới thì tạo theo §7 của guide; dự án có UI sẵn thì trích token từ code hiện tại.
2. Code UI: dùng đúng token trong `DESIGN.md`, không hard-code giá trị mới.
3. Rà UI: liệt kê chỗ lệch token kèm `file:dòng`.
4. Chạy `npx @google/design.md lint` sau khi sửa `DESIGN.md`.
