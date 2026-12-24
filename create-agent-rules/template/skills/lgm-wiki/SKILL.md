---
name: lgm-wiki
description: Tạo hoặc cập nhật kho tri thức .llm_wiki của dự án. Dùng sau khi xong một task, khi user yêu cầu ghi nhớ, hoặc khi dự án chưa có wiki.
---

# LLM Wiki

Đọc `.agent_rules/LLM_WIKI_GUIDE.md` trước, mỗi phiên.

1. Chưa có `.llm_wiki/`: khởi tạo theo §4 của guide.
2. Vừa xong task: tạo bản ghi task và cập nhật file tổng hợp theo §5; bị chặn thì theo §8.
3. Entry cũ đã sai thì đánh dấu `Superseded`, không xoá.
4. Không ghi secret, token, PII.
