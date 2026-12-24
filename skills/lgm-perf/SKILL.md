---
name: lgm-perf
description: Tối ưu hiệu năng có số đo trước và sau. Dùng khi user muốn code nhanh hơn, nhẹ hơn hoặc hỏi vì sao chậm.
---

# Tối ưu hiệu năng

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.4`.

1. Chọn chỉ số (latency, throughput, bộ nhớ, kích thước) và lệnh đo lặp lại được.
2. Đo **trước** khi sửa: cùng dữ liệu, cùng môi trường, nhiều lần chạy. Ghi trung vị và độ dao động.
3. Profile để tìm chỗ tốn nhất. Không tối ưu theo cảm giác.
4. Sửa một chỗ mỗi lần. Chạy test để chắc hành vi không đổi.
5. Đo **sau** bằng đúng lệnh ở bước 2.
6. Chênh lệch nằm trong dao động thì không được nói là nhanh hơn; hoàn tác nếu không đáng.

Báo cáo: lệnh đo, số lần chạy, số trước, số sau.
