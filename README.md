# LGM Agent Rules

> Bộ quy tắc kỹ thuật và skill `lgm-*` cho AI coding agent: **Claude Code, Cursor, Codex**. Cài bằng một lệnh.

## Tính năng

### Rule luôn áp dụng

`AGENTS.md` và `.agent_rules/BASE_RULES.md` buộc agent làm việc theo chuẩn, không phụ thuộc ngôn ngữ hay framework:

- Nói "nhanh hơn" phải có số đo trước và sau.
- Xoá mã phải có test và build chứng minh không hỏng; xoá cả tính năng thì hỏi trước.
- Mỗi lỗi sửa kèm một property test.
- Bất biến phải chứng minh được hoặc đưa ra phản ví dụ; test thường không phải chứng minh hình thức.
- Chỉ báo "xong" sau khi đã chạy kiểm chứng.
- Thao tác phá huỷ hoặc không đảo ngược thì hỏi trước.
- Model first: phân tích nghiệp vụ và mô hình dữ liệu, duyệt `docs/erd.json` rồi mới tạo schema và viết code.

Kèm chuẩn cho API, xử lý lỗi, log, bảo mật, dữ liệu, test, CI/CD và tài liệu. Section nào áp dụng tuỳ loại dự án (`BASE_RULES` §0).

### Skill gọi theo lệnh

| Skill | Dùng để |
|-------|---------|
| `lgm-fix` | Sửa lỗi: tìm root cause, viết property test fail, sửa |
| `lgm-perf` | Tối ưu hiệu năng với số đo trước và sau |
| `lgm-delete` | Xoá mã, dependency an toàn, có test và build làm bằng chứng |
| `lgm-invariant` | Chứng minh một bất biến hoặc tìm phản ví dụ |
| `lgm-review` | Review diff theo checklist trước merge |
| `lgm-wiki` | Đọc, đối chiếu và ghi tri thức dự án vào `.llm_wiki/`, kèm nhật ký hoạt động |
| `lgm-enforce` | Biến rule dạng văn bản thành type, lint, test, hook |
| `lgm-design` | Tạo và giữ đúng `DESIGN.md` cho giao diện |

Bốn skill `lgm-fix`, `lgm-perf`, `lgm-delete`, `lgm-invariant` có thêm **chế độ cả codebase**, dành cho mục tiêu lớn: nhanh hơn 100x, xoá một nửa mã, biến mọi bug cũ thành property test, chứng minh hoặc bác bỏ các bất biến ngầm. Tiến độ ghi vào `docs/lgm/`.

## Cài đặt

Chạy ở thư mục gốc của dự án (cần Node 14+):

```bash
npx @dongocquy/create-agent-rules                        # cả 3 agent
npx @dongocquy/create-agent-rules --agent claude         # chỉ Claude Code
npx @dongocquy/create-agent-rules --agent cursor,codex   # chọn nhiều
```

| Agent | Skill được cài vào | Gọi skill |
|-------|--------------------|-----------|
| Claude Code | `.claude/skills/` | `/lgm-fix` |
| Cursor | `.agents/skills/` | `/lgm-fix` |
| Codex | `.agents/skills/` | `$lgm-fix` |

Cursor cũng đọc được `.claude/skills/`. Nếu thấy skill hiện hai lần, cài riêng một thư mục bằng `--agent`.

## Sử dụng

Rule có hiệu lực ngay: agent đọc `AGENTS.md` rồi mở guide phù hợp. Skill thì gọi theo lệnh, hoặc agent tự chọn khi yêu cầu khớp mô tả.

```text
/lgm-fix API /orders trả 500 khi giỏ hàng rỗng
/lgm-perf trang danh sách tải chậm
/lgm-invariant số dư tài khoản không bao giờ âm
/lgm-review

# Cả codebase
/lgm-perf mục tiêu nhanh hơn 100x cho luồng import
/lgm-delete thu nhỏ một nửa codebase
/lgm-fix phủ property test cho mọi bug đã sửa
/lgm-invariant tìm mọi bất biến ngầm
```

## Những gì được ghi vào dự án

```
.
├── AGENTS.md              # Điểm vào, các gate luôn áp dụng
├── .agent_rules/
│   ├── BASE_RULES.md      # Nguyên tắc lập trình và chuẩn kỹ thuật
│   ├── LLM_WIKI_GUIDE.md  # Kho tri thức .llm_wiki/
│   └── DESIGN_MD_GUIDE.md # Mô tả visual identity
├── .claude/skills/lgm-*/  # Claude Code
└── .agents/skills/lgm-*/  # Cursor, Codex
```

Chạy lại lệnh cài để cập nhật:

- `AGENTS.md` đã có nội dung của bạn: bộ rule được **append**; đã cài rồi thì **bỏ qua**.
- File trong `.agent_rules/` và skill `lgm-*`: **ghi đè** bản mới. Đừng sửa trực tiếp các file này.
- File và skill khác của bạn không bị đụng tới. Installer không xoá file nào.

## Phát triển

Cần Node 22+.

```bash
npm ci
npm test
```

Nguồn nằm ở `AGENTS.md`, `.agent_rules/`, `skills/`. Sau khi sửa, đồng bộ sang template (dòng đầu `AGENTS.md` là rule riêng của repo này, không đóng gói):

```bash
cp .agent_rules/*.md create-agent-rules/template/.agent_rules/
cp -R skills/. create-agent-rules/template/skills/
tail -n +3 AGENTS.md > create-agent-rules/template/AGENTS.md
```

Phát hành: commit, `git tag v<version>`, rồi `bash scripts/release-npm.sh <version>`.

## License

MIT — xem [LICENSE](./LICENSE).

Tham khảo: [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (Andrej Karpathy) và [design.md](https://github.com/google-labs-code/design.md) (Google Labs, Apache 2.0).
