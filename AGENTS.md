# TUYỆT ĐỐI, ĐẶC BIỆT tuân thủ nguyên tắc không thay đổi code ở trong image agent nousresearch/hermes-agent:latest

# AGENTS.md — Entry point (agent-rules)

> Đọc file này trước, rồi mở đúng guide theo việc đang làm. Chi tiết nằm trong [`.agent_rules/`](.agent_rules/); file này chỉ điều hướng.

## Thứ tự ưu tiên khi mâu thuẫn

1. Yêu cầu tường minh của user trong phiên hiện tại.
2. `AGENTS.md` + [`BASE_RULES.md`](.agent_rules/BASE_RULES.md).
3. Guide chuyên đề.
4. Hành vi mặc định của agent.

## Ngôn ngữ

Giao tiếp bằng **ngôn ngữ user đang dùng**; thuật ngữ, lệnh, code, log, error message giữ nguyên **tiếng Anh**.

## Đọc gì, khi nào

| Tài liệu | Khi nào MUST đọc |
|----------|------------------|
| [`BASE_RULES.md`](.agent_rules/BASE_RULES.md) | Trước mọi thay đổi code. Xem §0 để biết section nào áp dụng |
| [`LLM_WIKI_GUIDE.md`](.agent_rules/LLM_WIKI_GUIDE.md) | Trước khi tạo, đọc, sửa `.llm_wiki/` (đọc lại mỗi phiên). Dự án chưa có wiki → §4 |
| [`DESIGN_MD_GUIDE.md`](.agent_rules/DESIGN_MD_GUIDE.md) | Dự án có UI: tạo / dùng / review `DESIGN.md` |

## Skill

`lgm-fix`, `lgm-perf`, `lgm-delete`, `lgm-invariant`, `lgm-review`, `lgm-init` (tạo, cập nhật bộ rule này), `lgm-wiki`, `lgm-design`, `lgm-enforce`, `lgm-features`: quy trình ngắn cho từng loại việc, trỏ về rule ở trên. Dùng khi yêu cầu khớp mô tả của skill.

## Gate luôn áp dụng (chi tiết trong `BASE_RULES`)

- Sửa lỗi: tìm root cause, kèm property test (§1.3).
- "Nhanh hơn": có số đo trước và sau (§1.4).
- Xoá mã: test + build chứng minh; xoá cả tính năng thì hỏi trước (§1.5).
- Bất biến: chứng minh hoặc đưa phản ví dụ; test không phải chứng minh hình thức (§1.6).
- Báo "done": chỉ sau khi vừa chạy verify và đọc output (§1.7).
- Phá huỷ / không đảo ngược: hỏi trước (§1.8). Không commit secret (§5.5).
- **Model first:** feature có dữ liệu đi theo nghiệp vụ → model → `docs/erd.json` (user duyệt) → schema → migration → code (§13.3).
- Từ chối hoặc đẩy lùi yêu cầu: dẫn section cụ thể.
