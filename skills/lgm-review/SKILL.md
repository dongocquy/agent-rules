---
name: lgm-review
description: Rà thay đổi hiện tại theo checklist trước merge. Dùng khi user yêu cầu review diff, branch hoặc PR theo bộ rule LGM.
---

# Review trước merge

Rule gốc: `.agent_rules/BASE_RULES.md`. Đọc `BASE_RULES §0` để biết section nào áp dụng, rồi `BASE_RULES §14`.

1. Lấy diff (`git diff` so với nhánh gốc). Chưa rõ nhánh gốc thì hỏi.
2. Chạy format, lint, test, build của dự án, đọc output.
3. Đối chiếu từng dòng checklist §14; section không áp dụng ghi N/A.
4. Mỗi phát hiện ghi `file:dòng`, mức độ (chặn / nên sửa / nhỏ), kịch bản gây lỗi, cách sửa. Xác minh trên code trước khi nêu.
5. Chỉ báo cáo. Không tự sửa khi user chưa yêu cầu.

Kết luận: được merge hay chưa, và phần nào chưa kiểm được.
