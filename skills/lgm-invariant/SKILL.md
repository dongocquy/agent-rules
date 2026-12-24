---
name: lgm-invariant
description: Kiểm tra một bất biến bằng cách chứng minh hoặc đưa ra phản ví dụ. Dùng khi user hỏi một tính chất có luôn đúng không, hoặc khi code dựa vào giả định đó.
---

# Bất biến

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.6`.

1. Phát biểu bất biến chính xác: miền input, trạng thái đầu, điều phải luôn đúng.
2. Tìm phản ví dụ trước: giá trị biên, thứ tự thực thi xen kẽ, lỗi giữa chừng, sinh input tự động.
3. Có phản ví dụ thì thu nhỏ và đưa lệnh tái hiện.
4. Không có thì chứng minh: lập luận đủ mọi trường hợp (quy nạp, phân ca), type system, model checker hoặc proof assistant.
5. Kết luận đúng một trong ba: **đã chứng minh** (kèm giả định), **bị bác bỏ** (kèm phản ví dụ), **chưa chứng minh**.

Test thường và property test chỉ là bằng chứng thực nghiệm, không gọi là chứng minh hình thức.
