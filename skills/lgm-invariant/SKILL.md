---
name: lgm-invariant
description: Kiểm tra một bất biến bằng cách chứng minh hoặc đưa ra phản ví dụ. Dùng khi user hỏi một tính chất có luôn đúng không, hoặc khi code dựa vào giả định đó. Gồm cả chiến dịch tìm mọi bất biến ngầm trong codebase rồi chứng minh hoặc bác bỏ.
---

# Bất biến

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.6`.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/BASE_RULES.md`.

**Không có đối số:** hỏi user tính chất hoặc module cần kiểm. Không tự quét cả codebase.

1. Phát biểu bất biến chính xác: miền input, trạng thái đầu, điều phải luôn đúng.
2. Tìm phản ví dụ trước: giá trị biên, thứ tự thực thi xen kẽ, lỗi giữa chừng, sinh input tự động.
3. Có phản ví dụ thì thu nhỏ và đưa lệnh tái hiện.
4. Không có thì chứng minh: lập luận đủ mọi trường hợp (quy nạp, phân ca), type system, model checker hoặc proof assistant.
5. Báo cáo đúng một trong ba: **đã chứng minh** (kèm giả định), **bị bác bỏ** (kèm phản ví dụ), **chưa chứng minh**.
6. Bị bác bỏ thì nêu hậu quả; chỉ sửa khi user yêu cầu, theo `lgm-fix`.

Test thường và property test chỉ là bằng chứng thực nghiệm, không gọi là chứng minh hình thức.

## Chế độ cả codebase

Dùng khi user muốn tìm các bất biến ngầm mà code đang dựa vào.

1. Quét theo module: assert, comment "luôn/không bao giờ", ép kiểu và bỏ qua null, giả định thứ tự gọi, lock và transaction, ràng buộc DB, cache phải khớp nguồn, `default` không xử lý.
2. Ghi vào `docs/lgm/invariants.md`: phát biểu, nơi dựa vào (`file:dòng`), nơi duy trì, hậu quả nếu sai, trạng thái.
3. Xử lý theo hậu quả giảm dần, mỗi mục theo các bước ở trên.
4. Đã chứng minh thì ưu tiên mã hoá vào type, constraint hoặc model để máy kiểm. Bị bác bỏ thì đưa phản ví dụ và hỏi user trước khi sửa hành vi.
5. Không khẳng định đã tìm hết: nêu phần đã quét, phần chưa quét, số mục đã chứng minh, bị bác bỏ, chưa chứng minh.
