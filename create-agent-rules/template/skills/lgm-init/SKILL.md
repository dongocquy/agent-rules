---
name: lgm-init
description: Tạo hoặc cập nhật bộ rule LGM trong dự án (AGENTS.md, CLAUDE.md, .agent_rules). Chỉ chạy khi user gọi lgm-init.
disable-model-invocation: true
---

# Khởi tạo rule cho dự án

**Không có đối số:** khởi tạo hoặc cập nhật ở thư mục gốc dự án.

1. Kiểm tra đang đứng ở gốc dự án. `git status` còn thay đổi ở `AGENTS.md`, `CLAUDE.md`, `.agent_rules/` thì báo user trước, vì file trong `.agent_rules/` bị ghi đè.
2. Chạy `node <thư mục skill này>/init.js`. Đang dùng Claude Code thì thêm `--claude` để `CLAUDE.md` import `AGENTS.md`.
3. Script báo `AGENTS.md` có bộ rule bản cũ thì hỏi user trước khi xoá phần cũ, rồi chạy lại.
4. Xem `git diff`. Nội dung của user ngoài khối đánh dấu `@agent-rules` phải còn nguyên.

Báo cáo: file đã tạo, cập nhật hoặc giữ nguyên, và việc user cần làm thêm.
