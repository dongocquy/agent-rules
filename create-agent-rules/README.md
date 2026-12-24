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
| `AGENTS.md` | Có, chưa cài bộ rule | **Append** vào cuối (giữ nguyên nội dung có sẵn) |
| `AGENTS.md` | Có, đã cài bộ rule | **Bỏ qua** (chạy lại không nhân đôi) |
| `.agent_rules/` | Không | Tạo mới toàn bộ |
| `.agent_rules/<file>` | Có | **Ghi đè** bản mới nhất |

Installer không xoá file nào.

## Nâng cấp từ 1.x

`2.0.0` bỏ các skill Superpowers, `PM_TASK_GUIDE.md` và `SSO_GUIDE.md`. Installer không xoá file cũ và không cập nhật phần `AGENTS.md` đã cài, nên làm tay:

> **Nên xoá ngay `SSO_GUIDE.md` cũ:** code mẫu trong đó cho phép tạo phiên đăng nhập giả. Dự án đã làm theo cần rà lại endpoint tạo session.

1. Commit hoặc sao lưu trước.
2. Xoá file cũ:

   ```bash
   cd .agent_rules && rm -f PM_TASK_GUIDE.md SSO_GUIDE.md index.md \
     brainstorming.md dispatching-parallel-agents.md executing-plans.md \
     finishing-a-development-branch.md receiving-code-review.md \
     requesting-code-review.md subagent-driven-development.md \
     systematic-debugging.md test-driven-development.md using-git-worktrees.md \
     verification-before-completion.md writing-plans.md writing-skills.md && cd ..
   ```

3. Trong `AGENTS.md`, xoá phần của bộ rule cũ: từ dòng `## Appended by create-agent-rules` đến hết. Nếu cả file do installer tạo và bạn chưa sửa gì, xoá cả file.
4. Chạy lại `npx @dongocquy/create-agent-rules`.

## Có gì bên trong

Sau khi cài, dự án của bạn sẽ có:

```
.
├── AGENTS.md              # Entry point — đọc trước khi làm gì
└── .agent_rules/          # 3 file rule + guide
    ├── BASE_RULES.md      # Nguyên tắc lập trình + tiêu chuẩn kỹ thuật (14 section)
    ├── LLM_WIKI_GUIDE.md  # Xây dựng LLM Wiki theo pattern Karpathy
    └── DESIGN_MD_GUIDE.md # Mô tả visual identity cho agent (DESIGN.md)
```

## Ghi nhận

Dự án tổng hợp và Việt hóa từ:

- [Andrej Karpathy — LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) — knowledge base pattern
- [google-labs-code/design.md](https://github.com/google-labs-code/design.md) — Apache 2.0 — visual identity spec

## License

MIT — [nguồn trên GitHub](https://github.com/dongocquy/agent-rules)
