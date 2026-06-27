---
name: writing-skills
description: Dùng khi tạo skill mới, sửa skill có sẵn, hoặc kiểm thử skill trước khi triển khai.
category: meta
trigger: Authoring/editing SKILL.md; cần skill hoạt động trên nhiều agent
source_upstream: https://github.com/obra/superpowers/tree/main/skills/writing-skills
---

# Writing Skills — TDD cho tài liệu quy trình

## Khi nào dùng

- Tạo skill mới cho plugin/agent
- Sửa skill đã có (**skill = code định hình hành vi** — đổi wording có thể đổi outcome)
- **Bắt buộc nền:** đã hiểu [test-driven-development.md](test-driven-development.md)

## Hard rules (KHÔNG được vi phạm)

- **Viết skill = TDD cho documentation:** baseline (agent vi phạm) → skill → agent tuân thủ → refactor (đóng lỗ hổng)
- **Nếu chưa thấy agent fail** khi không có skill → **không** biết skill có dạy đúng không
- **Description YAML:** chỉ mô tả **khi nào** dùng (`Use when...`), **không** tóm tắt workflow trong description — nếu không Claude/agent có thể **bỏ qua body** skill (lỗi CSO)

## Quy trình (map TDD → skill)

| TDD | Skill |
|-----|-------|
| Test case | Pressure scenario + subagent |
| Production code | `SKILL.md` |
| RED | Agent vi phạm rule (ghi lại rationalization) |
| GREEN | Skill viết để chặn đúng violation đó |
| Refactor | Bịt lỗ hổng mới, giữ compliance |

**Vòng lặp:** baseline scenario **trước** khi viết skill → ghi rationalizations → skill tối thiểu → verify agent comply → adversarial re-test.

## Cấu trúc thư mục (upstream)

```text
skills/
  skill-name/
    SKILL.md           # bắt buộc
    supporting-file.* # chỉ khi cần (heavy ref >100 dòng, script)
```

## SKILL.md skeleton (rút gọn)

```markdown
---
name: Skill-Name-With-Hyphens
description: Use when [triggering conditions ONLY — no workflow summary]
---

# Title

## Overview
## When to Use
## Core Pattern / Quick Reference
## Implementation (link nếu dài)
## Common Mistakes
```

**YAML:** `name` + `description` (agentskills.io spec); description max ~500 chars nếu có thể; **third person**.

## Claude Search Optimization (CSO) — tóm tắt

1. **Description:** trigger cụ thể, symptom, situation — **never** "code review giữa các task" nếu skill thực tế là **hai** lớp review
2. **Keywords:** error messages, flaky, race, tools, filenames
3. **Naming:** động từ-first: `condition-based-waiting` not `async-helpers`
4. **Token budget:** skill hay load <200 words nếu có thể; chi tiết → file phụ

## Khi tạo skill vs không

**Tạo khi:** kỹ thuật không hiển nhiên; tái sử dụng đa dự án; pattern rộng.

**Không tạo:** one-off; convention chỉ 1 project (→ `AGENTS.md` / CLAUDE.md); có thể enforce bằng tool/regex.

## Types

- **Technique** — bước cụ thể
- **Pattern** — cách suy nghĩ
- **Reference** — API/docs dài (tách file)

## Red flags

- Mô tả YAML chứa workflow → agent skip đọc body
- Skill là "câu chuyện" một lần thay vì kỹ thuật tái dùng
- Sửa Red Flags / rationalization tables mà không có eval

## Anti-patterns

| Sai | Đúng |
|-----|------|
| Viết skill dài 800 từ không test | Baseline pressure test trước |
| Nhét toàn bộ flags CLI vào SKILL | `--help` + một dòng trong SKILL |

## Liên kết

- Gốc: [https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) (đầy đủ: testing methodology, anthropic-best-practices cross-ref)
- TDD: [test-driven-development.md](test-driven-development.md)
- Best practices bổ sung trong repo gốc: `anthropic-best-practices.md` (nếu có trong bản superpowers)
