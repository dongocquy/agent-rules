---
name: verification-before-completion
description: Dùng ngay trước khi tuyên bố hoàn thành, đã fix, hoặc test pass — bắt buộc có bằng chứng lệnh chạy trong message hiện tại.
category: verify
trigger: Sắp nói done/pass/fixed/complete; trước commit/PR/update_task DONE
source_upstream: https://github.com/obra/superpowers/tree/main/skills/verification-before-completion
---

# Verification Before Completion

## Khi nào dùng

- **Trước mọi** cách diễn đạt thành công: done, fixed, passes, works, ready, green, …
- Trước commit, push, PR, merge, `update_task(DONE)`, chuyển task tiếp

## Hard rules (KHÔNG được vi phạm)

```
NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE
```

**Gate (mọi claim):**

1. **IDENTIFY** — Lệnh nào chứng minh claim?
2. **RUN** — Chạy **đủ** lệnh, **mới** trong message này
3. **READ** — Toàn bộ output, exit code, số fail
4. **VERIFY** — Output có khớp claim không?
5. **ONLY THEN** — Nói kết quả **kèm** bằng chứng (trích quote ngắn nếu cần)

Bỏ bất kỳ bước nào = không verify.

## Quy trình

| Claim | Cần | Không đủ |
|-------|-----|-----------|
| Tests pass | Output test: 0 failures | "Lần trước đã pass" |
| Lint sạch | Output lint: 0 errors | Chỉ build |
| Build OK | Build exit 0 | Lint pass |
| Bug đã fix | Repro + test/lệnh chứng minh triệu chứng hết | "Đã sửa code" |

## Templates / Checklist

**Regression test (TDD):**

```text
Write test → run pass → revert fix → run MUST fail → restore → run pass
```

Không làm vòng này thì chưa chứng minh regression test bắt được bug.

**Delegation:** Agent báo success → **đọc diff / chạy lại verify** — không tin report.

## Red flags — STOP

- Từ "should", "probably", "seems"
- "Great!", "Done!", "Perfect!" **trước** khi có output verify
- Bất kỳ ngụ ý success **khi chưa** chạy lệnh trong message đó

## Anti-patterns

| Biện minh | Thực tế |
|-----------|---------|
| "Chắc OK rồi" | RUN |
| "Tin agent báo success" | Verify độc lập |
| "Mệt rồi, lần này bỏ qua" | Không ngoại lệ |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md)
- TDD: [test-driven-development.md](test-driven-development.md)
