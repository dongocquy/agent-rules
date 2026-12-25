---
name: lgm-enforce
description: Biến rule dạng văn bản cho agent thành type, lint, test hoặc hook. Dùng khi user muốn cưỡng chế rule bằng máy, rút gọn AGENTS.md, skill, cursor rules, spec, hoặc khi một rule cứ bị vi phạm.
---

# Cưỡng chế rule bằng máy

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.9`.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/BASE_RULES.md`.

**Không có đối số:** chỉ kiểm kê và đề xuất, không sửa file nào, rồi hỏi user chọn.

1. Kiểm kê mọi văn bản chỉ dẫn agent: `AGENTS.md`, `CLAUDE.md`, skills, cursor rules, tài liệu kiến trúc và spec. Ghi từng rule vào `docs/lgm/enforce.md` kèm nguồn `file:dòng`.
2. Phân loại mỗi rule: **máy kiểm được**, **một phần**, **cần phán đoán**. Rule đã có lint hay test thì ghi tên.
3. Chọn công cụ theo thứ tự: type, rồi lint hoặc test sẵn có của dự án, rồi script CI, rồi hook. Thêm dependency theo `BASE_RULES §5.8`. Đổi CI, hook hay cấu hình agent thì hỏi trước.
4. Mỗi kiểm tra MUST được thấy **fail** trên một vi phạm cố ý và **pass** trên code đúng. Thông báo lỗi nêu rule và cách sửa.
5. Chạy trên toàn repo. Vi phạm có sẵn thì báo, không tắt kiểm tra để cho qua.
6. Chỉ rút gọn văn bản khi kiểm tra thay thế đã chạy trong CI hoặc hook. Phần cần phán đoán giữ nguyên. Không chắc thì giữ.

Báo cáo: số rule theo từng loại, kiểm tra đã thêm, văn bản đã bỏ, rule chưa cưỡng chế được.
