---
name: lgm-fix
description: Sửa bug, test fail hoặc hành vi sai theo root cause, kèm property test. Dùng khi user báo lỗi hoặc yêu cầu fix. Gồm cả chiến dịch biến mọi bug đã từng sửa trong lịch sử thành property test.
---

# Sửa lỗi

Rule gốc: `.agent_rules/BASE_RULES.md`. Đọc `BASE_RULES §1.3` trước khi làm.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/BASE_RULES.md`.

**Không có đối số:** nếu test hoặc build đang fail thì xử lý cái đó; không thì hỏi user lỗi nào. Không tự mở chiến dịch cả codebase.

1. Tái hiện lỗi. Đọc đủ error và stack trace. Không tái hiện được thì thu thập thêm dữ liệu, không đoán.
2. Truy ngược dữ liệu tới nơi phát sinh, nêu root cause bằng một hai câu.
3. Viết property test phát biểu tính chất đúng với mọi input hợp lệ. Chạy, phải **fail đúng lý do**, ghi lại phản ví dụ. Dự án chưa có thư viện property test thì thêm theo `BASE_RULES §5.8`. Không viết được test (ví dụ lỗi cấu hình thuần) thì nói rõ lý do, không viết test cho có.
4. Sửa nhỏ nhất, đúng ở nguồn. Không refactor kèm. Sửa đụng mô hình dữ liệu thì theo `BASE_RULES §13.3`.
5. Chạy property test và toàn bộ suite, đọc output (`BASE_RULES §1.7`).
6. Sửa 3 lần vẫn fail thì dừng, báo user và xem lại kiến trúc.

Báo cáo: root cause, phản ví dụ, thay đổi, kết quả lệnh đã chạy.

## Chế độ cả codebase

Dùng khi user muốn phủ property test cho các bug đã sửa trước đây.

1. Gom danh sách bug: `git log` (commit `fix`, revert), issue và PR đã đóng, changelog, `.llm_wiki/`. Ghi vào `docs/lgm/bugs.md`, mỗi bug một dòng kèm commit sửa.
2. Mỗi bug: đọc diff, rút ra tính chất đã bị vi phạm, tổng quát hơn ví dụ trong report.
3. Viết property test, rồi chứng minh nó bắt được bug: chạy trên code trước bản sửa (hoặc hoàn tác bản sửa trong worktree tạm) phải fail, chạy trên code hiện tại phải pass.
4. Fail trên code hiện tại là bug còn sống: báo user, xử lý theo quy trình sửa lỗi ở trên.
5. Bug không viết được test (mã đã xoá, chỉ lỗi cấu hình) ghi rõ lý do. Kết thúc bằng số đã phủ, còn lại, bỏ qua.
