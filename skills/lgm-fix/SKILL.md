---
name: lgm-fix
description: Sửa bug, test fail hoặc hành vi sai theo root cause, kèm property test. Dùng khi user báo lỗi hoặc yêu cầu fix.
---

# Sửa lỗi

Rule gốc: `.agent_rules/BASE_RULES.md`. Đọc `BASE_RULES §1.3` trước khi làm.

1. Tái hiện lỗi. Đọc đủ error và stack trace. Không tái hiện được thì thu thập thêm dữ liệu, không đoán.
2. Truy ngược dữ liệu tới nơi phát sinh, nêu root cause bằng một hai câu.
3. Viết property test phát biểu tính chất đúng với mọi input hợp lệ. Chạy, phải **fail đúng lý do**, ghi lại phản ví dụ.
4. Sửa nhỏ nhất, đúng ở nguồn. Không refactor kèm.
5. Chạy property test và toàn bộ suite, đọc output (`BASE_RULES §1.7`).
6. Sửa 3 lần vẫn fail thì dừng, báo user và xem lại kiến trúc.

Báo cáo: root cause, phản ví dụ, thay đổi, kết quả lệnh đã chạy.
