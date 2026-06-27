---
name: receiving-code-review
description: Dùng khi nhận feedback review — trước khi implement gợi ý, nhất là khi feedback mơ hồ hoặc đáng ngờ về kỹ thuật.
category: review
trigger: Có comment PR / review agent / partner góp ý code
source_upstream: https://github.com/obra/superpowers/tree/main/skills/receiving-code-review
---

# Receiving Code Review — Tiếp nhận review

## Khi nào dùng

- Mọi feedback review — **trước** khi sửa code theo gợi ý
- Đặc biệt khi: unclear, có vẻ sai với codebase, conflict với quyết định trước

## Hard rules (KHÔNG được vi phạm)

**Response pattern:**

1. READ — đọc hết, chưa "cảm xúc"
2. UNDERSTAND — diễn giải lại bằng lời mình (hoặc hỏi)
3. VERIFY — đối chiếu code thật tế
4. EVALUATE — có đúng **cho repo này** không?
5. RESPOND — xác nhận kỹ thuật hoặc push back có lý
6. IMPLEMENT — **một mục một lần**, test từng mục

**FORBIDDEN (performative):**

- Không: "You're absolutely right!", "Great point!", "Thanks!" …
- Thay bằng: mô tả fix ngắn hoặc hỏi làm rõ, hoặc làm và để code nói

**Feedback unclear:**

- STOP — không implement **bất kỳ** mục nào nếu còn mục chưa hiểu (tránh implement một nửa sai ngữ cảnh)

## Quy trình

**Ngoài team / reviewer lạ:** skeptic + verify — đúng stack? break gì? legacy?

**YAGNI:** Nếu review bảo "làm đúng chuẩn enterprise" — `grep` usage; không ai gọi → đề xuất bỏ (hỏi partner)

**Thứ tự sửa (nhiều mục):** clarify → blocking/security → đơn giản → phức tạp — test từng bước

## Templates / Checklist

**Push back đúng cách:**

```text
Đã kiểm tra: [X]. Kết luận: [Y]. Lý do không áp dụng: [Z]. Cần quyết định: [...]
```

**Khi bạn push back sai:**

```text
Đã verify [X], bạn đúng. Hiểu lầm vì [reason]. Đang sửa ở [location].
```

Không dài dòng xin lỗi.

## Red flags — STOP

- Implement ngay khi chưa verify
- Đồng ý kịch tính ("thanks", "great")
- Batch nhiều fix không test từng phần

## Anti-patterns

| Sai | Đúng |
|-----|------|
| "Thanks!" | Mô tả thay đổi hoặc im lặng làm |
| Implement 1,2,3 khi 4,5 unclear | Hỏi 4,5 trước |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md)
- Yêu cầu review: [requesting-code-review.md](requesting-code-review.md)
