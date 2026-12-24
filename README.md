# agent-rules

> Bộ quy tắc làm việc cho AI coding agent — tiếng Việt, hành động được, cài bằng một dòng lệnh.

## Tính năng

| Thành phần | Mô tả |
|-----------|-------|
| **BASE_RULES** | Nguyên tắc lập trình + chuẩn kỹ thuật bắt buộc, chia theo loại dự án: API, lỗi, log, bảo mật, DB, test, CI/CD, repo layout. Tham chiếu RFC, ISO, OWASP, 12-Factor, SemVer, Conventional Commits. |
| **LLM Wiki Guide** | Hướng dẫn xây dựng kho tri thức `.llm_wiki/` cho agent — theo pattern của Andrej Karpathy. Tự động tích lũy kiến thức qua từng task. |
| **DESIGN.md Guide** | Hướng dẫn tạo `DESIGN.md` — mô tả visual identity cho coding agent bằng YAML token + prose. Tích hợp CLI `@google/design.md`. |

## Cài đặt

```bash
npx @dongocquy/create-agent-rules
```

Hành vi:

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

## Cấu trúc

```
.
├── AGENTS.md              # Entry point — đọc trước khi làm gì
├── .agent_rules/          # Rule + guide chi tiết (3 file)
│   ├── BASE_RULES.md      # Nguyên tắc lập trình + tiêu chuẩn kỹ thuật
│   ├── LLM_WIKI_GUIDE.md  # Hướng dẫn xây dựng LLM Wiki
│   └── DESIGN_MD_GUIDE.md # Hướng dẫn tạo DESIGN.md
├── create-agent-rules/    # Package npx (publish lên npm)
└── docs/specs/            # Spec tài liệu thiết kế
```

## Cách dùng

Sau khi cài, agent tự động đọc `AGENTS.md` → điều hướng đến đúng guide trong `.agent_rules/`.

**Luồng mặc định:** `BASE_RULES` + `LLM_WIKI_GUIDE` (khi có `.llm_wiki/`) + `DESIGN_MD_GUIDE` (khi có UI).

Rule không gắn với ngôn ngữ, framework hay hệ thống cụ thể. [`BASE_RULES` §0](.agent_rules/BASE_RULES.md) quy định section nào áp dụng cho loại dự án nào.

Bốn gate chính:

- Nói "nhanh hơn" phải có số đo trước và sau.
- Xoá mã phải có test và build chứng minh không hỏng; xoá cả tính năng thì hỏi trước.
- Mỗi lỗi sửa kèm một property test.
- Bất biến phải chứng minh được hoặc đưa ra phản ví dụ; test thường không phải chứng minh hình thức.

**Ví dụ:** Trước khi sửa lỗi → `BASE_RULES §1.3`: tìm root cause, viết property test fail, sửa, chạy lại verify.

## Phát triển

Cần Node 22 trở lên (installer chạy được từ Node 14).

```bash
npm ci
npm test        # property test cho installer và kiểm tra template
```

Sửa rule ở `AGENTS.md` / `.agent_rules/`, rồi đồng bộ sang template (dòng đầu `AGENTS.md` là rule riêng của repo này, không đóng gói):

```bash
cp .agent_rules/*.md create-agent-rules/template/.agent_rules/
tail -n +3 AGENTS.md > create-agent-rules/template/AGENTS.md
```

## Phát hành

```bash
npm login
git tag v<version>                        # sau khi đã commit
bash scripts/release-npm.sh <version>     # build từ tag, hỏi xác nhận trước khi publish
git push origin master v<version>
```

Thử trước, không publish: `DRY_RUN=1 REF=HEAD bash scripts/release-npm.sh <version>`. Script đặt version của package theo tham số.

## Ghi nhận & bản quyền

Dự án này tổng hợp, Việt hóa, và mở rộng từ các nguồn sau. Xin trân trọng ghi nhận tác giả và giấy phép gốc:

| Nguồn | Tác giả | License | Sử dụng trong |
|-------|---------|---------|---------------|
| [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Andrej Karpathy | — (public gist) | `LLM_WIKI_GUIDE.md` — cấu trúc `.llm_wiki/`, frontmatter, auto-populate, archive, activity log |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Google Labs | Apache 2.0 | `DESIGN_MD_GUIDE.md` — format DESIGN.md, YAML token, prose rationale, philosophy |

Ngoài ra, `BASE_RULES.md` tham chiếu các chuẩn quốc tế: RFC 2119 / 9457 / 9562 / 9700, ISO-8601, OWASP Top 10:2025, The Twelve-Factor App, SemVer 2.0.0, Conventional Commits 1.0.0, OpenTelemetry, W3C Trace Context.

## License

MIT — xem [LICENSE](./LICENSE).

Các thành phần từ bên thứ ba giữ nguyên license gốc:

- **DESIGN.md** (Google Labs): Apache 2.0
