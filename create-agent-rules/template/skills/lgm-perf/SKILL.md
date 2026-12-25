---
name: lgm-perf
description: Tối ưu hiệu năng có số đo trước và sau. Dùng khi user muốn code nhanh hơn, nhẹ hơn hoặc hỏi vì sao chậm. Gồm cả chiến dịch đạt mục tiêu lớn như nhanh hơn 10x, 100x trên toàn hệ thống.
---

# Tối ưu hiệu năng

Rule gốc: `.agent_rules/BASE_RULES.md`, `BASE_RULES §1.4`.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/BASE_RULES.md`.

**Không có đối số:** hỏi user chậm ở đâu và đích cần đạt. Không tự mở chiến dịch cả codebase.

1. Chọn chỉ số (latency, throughput, bộ nhớ, kích thước) và lệnh đo lặp lại được.
2. Đo **trước** khi sửa: cùng dữ liệu, cùng môi trường, nhiều lần chạy. Ghi trung vị và độ dao động.
3. Profile để tìm chỗ tốn nhất. Không tối ưu theo cảm giác.
   Không chạy tải hay profile trên production hoặc hệ thống dùng chung khi chưa được user đồng ý.
4. Sửa một chỗ mỗi lần. Chạy test để chắc hành vi không đổi.
5. Đo **sau** bằng đúng lệnh ở bước 2.
6. Chênh lệch nằm trong dao động thì không được nói là nhanh hơn; hoàn tác nếu không đáng.

Báo cáo: lệnh đo, số lần chạy, số trước, số sau.

## Chế độ cả codebase

Dùng khi user đặt đích tăng tốc (ví dụ 100x) hoặc không chỉ ra chỗ chậm.

1. Chốt đích: chỉ số, workload đại diện, hệ số cần đạt. Đo baseline, lưu lệnh đo vào repo để chạy lại được.
2. Profile toàn luồng, lập bảng phần thời gian của từng khâu. Muốn nhanh hơn N lần thì tổng phần không cải thiện được MUST dưới 1/N (định luật Amdahl); không thoả thì phải đổi kiến trúc hoặc bỏ hẳn khâu đó.
3. Làm theo thứ tự: bỏ việc thừa, đổi thuật toán và cấu trúc dữ liệu, giảm I/O và round trip, cache, song song, rồi mới tối ưu vi mô.
4. Mỗi vòng một thay đổi: test, đo, giữ hoặc hoàn tác, ghi vào `docs/lgm/perf.md`.
5. Dừng khi đạt đích, hoặc khi số đo cho thấy giới hạn. Báo hệ số thật đã đạt và điều kiện để đi tiếp.

Đổi hành vi, độ chính xác hay tính năng để lấy tốc độ thì hỏi trước.
