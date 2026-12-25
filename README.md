# LGM Skills

> Bộ quy tắc kỹ thuật và skill `lgm-*` cho AI coding agent: **Claude Code, Cursor, Codex**. Cài bằng một lệnh.

## Tính năng

### Rule cho dự án

Sau khi chạy `lgm-init`, `AGENTS.md` và `.agent_rules/BASE_RULES.md` yêu cầu agent làm việc theo chuẩn, không phụ thuộc ngôn ngữ hay framework:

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
| `lgm-init` | Tạo, cập nhật rule trong dự án |
| `lgm-fix` | Sửa lỗi: tìm root cause, viết property test fail, sửa |
| `lgm-perf` | Tối ưu hiệu năng với số đo trước và sau |
| `lgm-delete` | Xoá mã, dependency an toàn, có test và build làm bằng chứng |
| `lgm-invariant` | Chứng minh một bất biến hoặc tìm phản ví dụ |
| `lgm-review` | Review diff theo checklist trước merge |
| `lgm-wiki` | Đọc, đối chiếu và ghi tri thức dự án vào `.llm_wiki/`, kèm nhật ký hoạt động |
| `lgm-enforce` | Biến rule dạng văn bản thành type, lint, test, hook |
| `lgm-features` | Lập danh sách tính năng từ code, hoặc dò xem danh sách yêu cầu đã làm chưa |
| `lgm-design` | Tạo và giữ đúng `DESIGN.md` cho giao diện |

Bốn skill `lgm-fix`, `lgm-perf`, `lgm-delete`, `lgm-invariant` có thêm **chế độ cả codebase**, dành cho mục tiêu lớn: nhanh hơn 100x, xoá một nửa mã, biến mọi bug cũ thành property test, chứng minh hoặc bác bỏ các bất biến ngầm. Tiến độ ghi vào `docs/lgm/`.

## Cài đặt

Chạy ở thư mục gốc của dự án (cần Node 14+). Lệnh này chỉ cài skill, không đụng `AGENTS.md`, `CLAUDE.md` hay file khác của bạn.

Cả 3 agent:

```bash
npx @dongocquy/lgm-skills
```

Chỉ Claude Code:

```bash
npx @dongocquy/lgm-skills --agent claude
```

Chỉ Cursor:

```bash
npx @dongocquy/lgm-skills --agent cursor
```

Chỉ Codex:

```bash
npx @dongocquy/lgm-skills --agent codex
```

| Agent | Skill được cài vào | Gọi skill |
|-------|--------------------|-----------|
| Claude Code | `.claude/skills/` | `/lgm-fix` |
| Cursor | `.agents/skills/` | `/lgm-fix` |
| Codex | `.agents/skills/` | `$lgm-fix` |

Cài xong thì **mở lại agent** để nhận skill mới.

Cursor cũng đọc được `.claude/skills/`. Nếu thấy skill hiện hai lần, cài riêng một thư mục bằng `--agent`.

### Cài global

Cài một lần vào thư mục home, dự án nào cũng gọi được skill:

```bash
npx @dongocquy/lgm-skills --global
```

Chỉ cho một agent:

```bash
npx @dongocquy/lgm-skills --global --agent claude
```

Skill nằm ở `~/.claude/skills/` và `~/.agents/skills/`. `lgm-init` vẫn ghi rule vào dự án đang mở.

Trước đây dùng `@dongocquy/create-agent-rules` thì chuyển sang gói này.

## Bật rule cho dự án

Muốn rule luôn áp dụng trong mọi phiên, gọi trong agent:

```text
/lgm-init
```

`lgm-init` tạo hoặc cập nhật:

- `AGENTS.md`: chỉ quản lý phần nằm giữa hai dấu `@agent-rules`, nội dung khác của bạn giữ nguyên.
- `CLAUDE.md`: thêm dòng `@AGENTS.md` khi dùng Claude Code.
- `.agent_rules/`: bộ rule và guide, **ghi đè** bản mới. Đừng sửa trực tiếp.

Không chạy `lgm-init` thì các skill vẫn dùng được, chúng đọc bộ rule đi kèm.

## Sử dụng

Gọi skill theo lệnh, hoặc để agent tự chọn khi yêu cầu khớp mô tả.

Sửa lỗi:

```text
/lgm-fix API /orders trả 500 khi giỏ hàng rỗng
```

Tối ưu hiệu năng:

```text
/lgm-perf trang danh sách tải chậm
```

Kiểm tra bất biến:

```text
/lgm-invariant số dư tài khoản không bao giờ âm
```

Review trước merge:

```text
/lgm-review
```

Liệt kê tính năng từ code:

```text
/lgm-features
```

Dò danh sách yêu cầu:

```text
/lgm-features yeu-cau.xlsx
```

Tăng tốc cả codebase:

```text
/lgm-perf mục tiêu nhanh hơn 100x cho luồng import
```

Thu nhỏ codebase:

```text
/lgm-delete thu nhỏ một nửa codebase
```

Phủ test cho bug cũ:

```text
/lgm-fix phủ property test cho mọi bug đã sửa
```

Tìm bất biến ngầm:

```text
/lgm-invariant tìm mọi bất biến ngầm
```

## Cập nhật

Chạy lại lệnh cài (đúng cờ đã dùng) để lấy skill mới, rồi gọi `/lgm-init` để cập nhật rule. Installer chỉ ghi đè các thư mục skill `lgm-*` và không xoá file nào.

## Phát triển

Cần Node 22+.

Cài dependency:

```bash
npm ci
```

Chạy test:

```bash
npm test
```

Nguồn nằm ở `AGENTS.md`, `.agent_rules/`, `skills/`. Sau khi sửa, dựng lại template (dòng đầu `AGENTS.md` là rule riêng của repo này, không đóng gói):

```bash
bash scripts/sync-template.sh
```

## Phát hành

Sau khi commit, gắn tag:

```bash
git tag v<version>
```

Publish từ tag (hỏi xác nhận trước khi đẩy lên npm):

```bash
bash scripts/release-npm.sh <version>
```

Đẩy code và tag:

```bash
git push origin master v<version>
```

Thử trước, không publish:

```bash
DRY_RUN=1 REF=HEAD bash scripts/release-npm.sh <version>
```

## License

MIT — xem [LICENSE](./LICENSE).

Tham khảo: [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) (Andrej Karpathy) và [design.md](https://github.com/google-labs-code/design.md) (Google Labs, Apache 2.0).
