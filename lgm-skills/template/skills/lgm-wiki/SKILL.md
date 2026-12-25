---
name: lgm-wiki
description: Đọc, tạo hoặc cập nhật kho tri thức .llm_wiki và nhật ký hoạt động của dự án. Dùng khi bắt đầu làm trên dự án, sau khi xong một task, khi user yêu cầu ghi nhớ, hoặc khi dự án chưa có wiki.
---

# LLM Wiki

Đọc `.agent_rules/LLM_WIKI_GUIDE.md` trước, mỗi phiên.
Dự án chưa chạy `lgm-init` thì đọc bản đi kèm, tính từ thư mục skill này: `../lgm-init/assets/.agent_rules/LLM_WIKI_GUIDE.md`.

## 1. Chọn việc

Có đối số thì làm theo đối số (ví dụ `đọc`, `ghi quyết định ...`). Không có thì xét lần lượt:

| Tình trạng | Việc làm |
|------------|----------|
| Chưa có `.llm_wiki/` | Khởi tạo theo §4 của guide |
| Đã có wiki | Đọc và đối chiếu (mục 2), rồi ghi phần việc của phiên nếu có (mục 3) |

## 2. Đọc và đối chiếu

1. Đọc `.llm_wiki/index.md`, mở thêm file liên quan tới việc đang làm.
2. Đối chiếu với code, `docs/erd.json`, `docs/lgm/`. Code và các file đó là nguồn chuẩn.
3. Entry đã sai thì đánh dấu `Superseded` kèm lý do, không xoá.

## 3. Ghi

1. Task đã xong: theo §5 của guide. Task bị chặn: theo §8.
2. Thêm một dòng vào nhật ký hoạt động và xoay vòng theo §7.
3. Phiên chưa làm thay đổi gì thì không tạo bản ghi rỗng.

Không ghi secret, token, PII. Không tự commit (`BASE_RULES §1.8`).

## 4. Báo cáo

Liệt kê file đã tạo hoặc sửa, chỗ wiki lệch với code, và điều chưa xác minh được.
