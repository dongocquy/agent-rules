---
name: lgm-delete
description: Xoá mã chết, file, dependency hoặc tính năng một cách an toàn, có test và build làm bằng chứng. Dùng khi user yêu cầu xoá hoặc dọn code.
---

# Xoá mã

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.5`.

1. Xác định đang xoá **mã thừa** hay **cả một tính năng**. Tính năng thì **hỏi user trước**, nêu rõ ai bị ảnh hưởng.
2. Tìm mọi tham chiếu: import, gọi động, cấu hình, script, tài liệu, API công khai.
3. Chạy test và build **trước** khi xoá để biết trạng thái gốc.
4. Xoá, kể cả test, cấu hình và tài liệu chỉ phục vụ phần đó.
5. Chạy lại test và build. Fail thì hoàn tác hoặc sửa tham chiếu còn sót; không tắt test để cho qua.

Báo cáo: đã xoá gì, lệnh và kết quả trước, sau.
