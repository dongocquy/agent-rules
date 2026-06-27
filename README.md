# agent-rules

> Bộ quy tắc làm việc cho AI coding agent — tiếng Việt, hành động được, cài bằng một dòng lệnh.

## Tính năng

| Thành phần | Mô tả |
|-----------|-------|
| **BASE_RULES** | 14 section chuẩn kỹ thuật bắt buộc: API, lỗi, log, bảo mật, DB, test, CI/CD, repo layout. Tham chiếu RFC, ISO, OWASP, 12-Factor, SemVer, Conventional Commits. |
| **Superpowers** (13 skill) | Workflow phát triển phần mềm: brainstorm → plan → TDD → code review → verify → finish branch. Distilled tiếng Việt từ [obra/superpowers](https://github.com/obra/superpowers). |
| **LLM Wiki Guide** | Hướng dẫn xây dựng kho tri thức `.llm_wiki/` cho agent — theo pattern của Andrej Karpathy. Tự động tích lũy kiến thức qua từng task. |
| **DESIGN.md Guide** | Hướng dẫn tạo `DESIGN.md` — mô tả visual identity cho coding agent bằng YAML token + prose. Tích hợp CLI `@google/design.md`. |
| **PM Task Guide** | Workflow làm task qua MCP timeline (clone repo → code → commit → update task). Chỉ dùng khi được yêu cầu. |
| **SSO Guide** | Hướng dẫn tích hợp AWS Cognito SSO cho `*.dtgsoft.vn`. |

## Cài đặt

```bash
npx @dongocquy/create-agent-rules
```

Hành vi:

| File/thư mục | Đã tồn tại? | Hành vi |
|-------------|-------------|---------|
| `AGENTS.md` | Không | Tạo mới |
| `AGENTS.md` | Có | **Append** (không ghi đè) |
| `.agent_rules/` | Không | Tạo mới toàn bộ |
| `.agent_rules/*.md` | Có | **Ghi đè** bản mới nhất |

## Cấu trúc

```
.
├── AGENTS.md              # Entry point — đọc trước khi làm gì
├── .agent_rules/          # Rule + guide chi tiết (19 file)
│   ├── BASE_RULES.md      # Tiêu chuẩn kỹ thuật bắt buộc
│   ├── LLM_WIKI_GUIDE.md  # Hướng dẫn xây dựng LLM Wiki
│   ├── DESIGN_MD_GUIDE.md # Hướng dẫn tạo DESIGN.md
│   ├── PM_TASK_GUIDE.md   # Workflow PM (chỉ khi được yêu cầu)
│   ├── SSO_GUIDE.md       # Hướng dẫn tích hợp SSO
│   ├── index.md           # Mục lục Superpowers + sơ đồ workflow
│   └── *.md               # 13 skill Superpowers
├── create-agent-rules/    # Package npx (publish lên npm)
└── docs/superpowers/specs/# Spec tài liệu thiết kế
```

## Cách dùng

Sau khi cài, agent tự động đọc `AGENTS.md` → điều hướng đến đúng guide trong `.agent_rules/`.

**Luồng mặc định:** `BASE_RULES` + `LLM_WIKI_GUIDE` (khi có `.llm_wiki/`) + `DESIGN_MD_GUIDE` (khi có UI) + Superpowers.

**Ví dụ:** Trước khi code feature → đọc `brainstorming.md` → `writing-plans.md` → `test-driven-development.md`.

## Ghi nhận & bản quyền

Dự án này tổng hợp, Việt hóa, và mở rộng từ các nguồn sau. Xin trân trọng ghi nhận tác giả và giấy phép gốc:

| Nguồn | Tác giả | License | Sử dụng trong |
|-------|---------|---------|---------------|
| [obra/superpowers](https://github.com/obra/superpowers) | obra | MIT | 13 skill trong `.agent_rules/` — brainstorm, plan, TDD, code review, verify, finish branch, debug, worktree, parallel agents, subagent-driven dev, executing plans, writing plans, writing skills |
| [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Andrej Karpathy | — (public gist) | `LLM_WIKI_GUIDE.md` — cấu trúc `.llm_wiki/`, frontmatter, auto-populate, archive, activity log |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Google Labs | Apache 2.0 | `DESIGN_MD_GUIDE.md` — format DESIGN.md, YAML token, prose rationale, philosophy |

Ngoài ra, `BASE_RULES.md` tham chiếu các chuẩn quốc tế: RFC 2119 / 7807 / 9457 / 6749 / 7519 / 4122, ISO-8601, OWASP Top 10 2021 / ASVS, The Twelve-Factor App, SemVer 2.0.0, Conventional Commits 1.0.0, OpenTelemetry, W3C Trace Context.

## License

MIT — xem [LICENSE](./LICENSE).

Các thành phần từ bên thứ ba giữ nguyên license gốc:

- **Superpowers** (obra): MIT
- **DESIGN.md** (Google Labs): Apache 2.0
