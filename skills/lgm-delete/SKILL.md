---
name: lgm-delete
description: Xoá mã chết, file, dependency hoặc tính năng một cách an toàn, có test và build làm bằng chứng. Dùng khi user yêu cầu xoá hoặc dọn code. Gồm cả chiến dịch quét và thu nhỏ toàn bộ codebase, ví dụ xoá một nửa.
---

# Xoá mã

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.5`.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/BASE_RULES.md`.

**Không có đối số:** chỉ quét và liệt kê ứng viên kèm bằng chứng, **không xoá gì**, rồi hỏi user chọn.

1. Xác định đang xoá **mã thừa** hay **cả một tính năng**. Tính năng thì **hỏi user trước**, nêu rõ ai bị ảnh hưởng.
2. Tìm mọi tham chiếu: import, gọi động, cấu hình, script, tài liệu, API công khai. API hay thư viện có người dùng bên ngoài repo thì hỏi trước.
   Xoá bảng, cột hoặc dữ liệu là không đảo ngược: hỏi trước (`BASE_RULES §1.8`) và cập nhật model trước (`BASE_RULES §13.3`). Test và build không chứng minh được dữ liệu an toàn.
3. Chạy test và build **trước** khi xoá để biết trạng thái gốc.
4. Xoá, kể cả test, cấu hình và tài liệu chỉ phục vụ phần đó.
5. Chạy lại test và build. Fail thì hoàn tác hoặc sửa tham chiếu còn sót; không tắt test để cho qua.

Báo cáo: đã xoá gì, lệnh và kết quả trước, sau.

## Chế độ cả codebase

Dùng khi user muốn thu nhỏ codebase (ví dụ một nửa) mà không chỉ ra phần cần xoá.

1. Đo baseline: số dòng, file, dependency; test và build đang xanh. Chỗ không có test thì viết test hành vi trước khi đụng.
2. Lập danh sách ứng viên trong `docs/lgm/delete.md`, mỗi mục ghi bằng chứng và rủi ro. Theo thứ tự an toàn: mã không ai gọi, file và dependency thừa, mã trùng lặp, mã tự viết đã có trong thư viện chuẩn, lớp trừu tượng một người dùng, rồi mới đến tính năng ít dùng.
3. Tính năng chỉ liệt kê để user quyết, MUST NOT tự xoá.
4. Xoá theo đợt nhỏ, mỗi đợt test và build riêng để hoàn tác được.
5. Báo tỉ lệ thật. Đích là mục tiêu, không phải chỉ tiêu: MUST NOT đạt bằng cách xoá test, dồn dòng hay làm code khó đọc.
