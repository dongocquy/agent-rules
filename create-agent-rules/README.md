# @dongocquy/create-agent-rules

> Cài bộ quy tắc làm việc cho AI coding agent vào dự án — một dòng lệnh.

## Cài đặt

```bash
npx @dongocquy/create-agent-rules
```

## Hành vi

| File/thư mục | Đã tồn tại? | Hành vi |
|-------------|-------------|---------|
| `AGENTS.md` | Không | Tạo mới |
| `AGENTS.md` | Có | **Append** (không ghi đè nội dung có sẵn) |
| `.agent_rules/` | Không | Tạo mới toàn bộ 19 file |
| `.agent_rules/*.md` | Có | **Ghi đè** bằng phiên bản mới nhất |

## Có gì bên trong

Sau khi cài, dự án của bạn sẽ có:

```
.
├── AGENTS.md              # Entry point — đọc trước khi làm gì
└── .agent_rules/          # 19 file rule + guide
    ├── BASE_RULES.md      # Tiêu chuẩn kỹ thuật bắt buộc (14 section)
    ├── LLM_WIKI_GUIDE.md  # Xây dựng LLM Wiki theo pattern Karpathy
    ├── DESIGN_MD_GUIDE.md # Mô tả visual identity cho agent (DESIGN.md)
    ├── PM_TASK_GUIDE.md   # Workflow PM qua MCP timeline
    ├── SSO_GUIDE.md       # Tích hợp AWS Cognito SSO
    ├── index.md           # Mục lục Superpowers + sơ đồ workflow
    └── *.md               # 13 skill Superpowers (brainstorm, plan, TDD, review, debug...)
```

## Ghi nhận

Dự án tổng hợp và Việt hóa từ:

- [obra/superpowers](https://github.com/obra/superpowers) — MIT — workflow methodology
- [Andrej Karpathy — LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) — knowledge base pattern
- [google-labs-code/design.md](https://github.com/google-labs-code/design.md) — Apache 2.0 — visual identity spec

## License

MIT — [nguồn trên GitHub](https://github.com/dongocquy/agent-rules)
