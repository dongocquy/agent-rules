# TUYỆT ĐỐI, ĐẶC BIỆT tuân thủ nguyên tắc không thay đổi code ở trong image agent nousresearch/hermes-agent:latest

# AGENTS.md — Entry point (agent-rules)

> Repo **agent-rules** tập hợp quy tắc làm việc với PM (MCP timeline), LLM Wiki, **chuẩn kỹ thuật bắt buộc**, và phương pháp **Superpowers** (distilled tiếng Việt).
>
> **Đọc file này trước** rồi mở đúng guide chi tiết theo việc đang làm.
>
> **Luồng mặc định:** `BASE_RULES` + `LLM_WIKI_GUIDE` (khi có `.llm_wiki/`) + `DESIGN_MD_GUIDE` (khi có UI) + Superpowers. **`PM_TASK_GUIDE.md` không thuộc luồng mặc định** — xem [Cách dùng `PM_TASK_GUIDE.md`](#cách-dùng-pm_task_guidemd--chỉ-khi-được-yêu-cầu).

---

## Năm tài liệu chính

> Tất cả rule + guide chi tiết đặt trong [`.agent_rules/`](.agent_rules/). `AGENTS.md` chỉ là entry point.

| File | Khi nào đọc |
|------|-------------|
| [`.agent_rules/BASE_RULES.md`](.agent_rules/BASE_RULES.md) | **Đọc trước mọi thay đổi code.** Tiêu chuẩn kỹ thuật bắt buộc: API, lỗi, log, bảo mật, DB, test, CI/CD, repo layout, checklist merge (14 section, tham chiếu RFC / ISO / OWASP / 12-Factor / SemVer). |
| [`.agent_rules/LLM_WIKI_GUIDE.md`](.agent_rules/LLM_WIKI_GUIDE.md) | **Đọc trước khi đụng `.llm_wiki/` của bất kỳ dự án nào.** Cấu trúc, frontmatter, auto-populate, cập nhật sau mỗi task, archive, activity log. |
| [`.agent_rules/PM_TASK_GUIDE.md`](.agent_rules/PM_TASK_GUIDE.md) | **Chỉ khi user yêu cầu** task PM / MCP timeline. **Mặc định: bỏ qua** — MUST NOT tự mở, preload, hay áp workflow PM. |
| [`.agent_rules/DESIGN_MD_GUIDE.md`](.agent_rules/DESIGN_MD_GUIDE.md) | **Đọc khi dự án có UI / visual identity.** Cách tạo & bảo trì `DESIGN.md`: YAML token (màu, typography, spacing, component) + prose rationale. Tích hợp CLI `@google/design.md`. |
| [`.agent_rules/index.md`](.agent_rules/index.md) | Quy trình **Superpowers distilled**: brainstorm → plan → TDD → review → verify → finish branch; mục lục 13 skill. |

---

## Cách dùng `BASE_RULES.md`

[`.agent_rules/BASE_RULES.md`](.agent_rules/BASE_RULES.md) là **rule kỹ thuật cao nhất** (sau yêu cầu tường minh của user). Agent áp dụng nó như **gate**, không phải tham khảo tuỳ chọn.

### Thứ tự ưu tiên khi rule mâu thuẫn

1. Yêu cầu tường minh của user trong phiên hiện tại.
2. [`AGENTS.md`](AGENTS.md) + [`.agent_rules/BASE_RULES.md`](.agent_rules/BASE_RULES.md).
3. Superpowers skills trong [`.agent_rules/`](.agent_rules/).
4. Default behavior.

### Khi nào agent BẮT BUỘC mở `BASE_RULES.md`

| Thời điểm | Section cần đọc |
|-----------|-----------------|
| Trước khi thiết kế API mới hoặc đổi contract | §2 API & hợp đồng dữ liệu |
| Khi xử lý / trả lỗi | §3 Xử lý lỗi |
| Khi thêm log / metric / tracing | §4 Observability |
| Khi đụng auth, secret, input từ ngoài | §5 Bảo mật |
| Trước khi tạo / sửa schema DB, migration | §6 Dữ liệu & §13 Cấu trúc repo (`docs/erd.json`) |
| Khi service gọi service khác | §7 Giao tiếp service |
| Trước khi commit | §8 Mã nguồn (lint, Conventional Commits) |
| Trước khi mở PR | §9 Test + §14 Checklist trước merge |
| Khi setup pipeline / release | §10 CI/CD |
| Khi viết README / ADR / runbook | §12 Tài liệu |

### Quy tắc vận hành cho agent

- **Trước feature có DB:** MUST hỏi user về schema → tạo `docs/erd.json` → mới viết code (§13).
- **Không commit secret / `.env` / key / cert** trong bất kỳ trường hợp nào (§5.5).
- **Khi từ chối hoặc đẩy lùi yêu cầu user:** dẫn chiếu section cụ thể (vd "vi phạm `BASE_RULES §5.5`"), không nói chung chung.
- **Khi không chắc chuẩn nào áp dụng:** đọc lại section liên quan trong `BASE_RULES.md` **trước** khi hỏi user.
- **Trước khi claim "done":** đối chiếu §14 Checklist trước Merge + skill [`verification-before-completion`](.agent_rules/verification-before-completion.md).

---

## Cách dùng `LLM_WIKI_GUIDE.md` — bắt buộc khi xây / cập nhật `.llm_wiki/`

> **Iron Rule:** trước khi agent **tạo, đọc, hoặc cập nhật** bất kỳ file nào trong `.llm_wiki/` của một dự án, MUST đọc [`.agent_rules/LLM_WIKI_GUIDE.md`](.agent_rules/LLM_WIKI_GUIDE.md) **trong cùng phiên**. Không "nhớ" rule từ phiên trước — luôn re-read vì guide có thể đã update.

### Khi nào agent BẮT BUỘC đọc `LLM_WIKI_GUIDE.md`

| Tình huống | Hành động bắt buộc |
|-----------|--------------------|
| Dự án **chưa có** `.llm_wiki/` | Đọc `LLM_WIKI_GUIDE.md` §4 → auto-populate cấu trúc + draft `architecture.md` / `index.md` |
| Hoàn thành task PM (sắp `update_task` DONE) | Đọc §5 → tạo `tasks/<issue-id>.md` + cập nhật `patterns.md` / `decisions.md` / `architecture.md` / `index.md` |
| Task bị blocker | Đọc §8 → tạo task file với section `## Blocker` thay vì `## Giải pháp` |
| Vào phiên làm task mới trên dự án đã có `.llm_wiki/` | Đọc `.llm_wiki/index.md` của dự án + §1–§3 guide để hiểu wiki convention |
| Task > 6 tháng tuổi | Đọc §6 → archive vào `tasks/archive/` |
| Activity log trong `AGENTS.md` của dự án con vượt 10 entry | Đọc §7 → rotate sang `.llm_wiki/activity-log.md` |

### Nguyên tắc cốt lõi (rút từ guide — vẫn MUST đọc full guide)

- `.llm_wiki/` **MUST NOT** gitignore — commit cùng repo dự án, mỗi commit code đi kèm commit wiki.
- Agent **MUST NOT** xoá nội dung wiki cũ — chỉ bổ sung / cập nhật in-place.
- Mỗi task hoàn thành = **1 file** trong `.llm_wiki/tasks/` + cập nhật ngược lên `index.md`.
- `.llm_wiki/index.md` là file đọc đầu tiên mỗi phiên — MUST luôn current.
- Insight / conclusion bằng tiếng Việt; code / log / error message giữ tiếng Anh.

### Quan hệ với `BASE_RULES.md`

- `BASE_RULES.md` chi phối **cách viết code**.
- `LLM_WIKI_GUIDE.md` chi phối **cách ghi nhớ những gì đã code**.
- Hai file độc lập, đều áp dụng song song trong mọi task có touching code.

---

## Cách dùng `PM_TASK_GUIDE.md` — chỉ khi được yêu cầu

> **Iron Rule (opt-out mặc định):** Agent **MUST NOT** mở, đọc, hoặc áp dụng [`.agent_rules/PM_TASK_GUIDE.md`](.agent_rules/PM_TASK_GUIDE.md) trong luồng làm việc thông thường. File này là **tài liệu theo yêu cầu**, không phải entry point và không nằm trong checklist khởi động phiên.

### Mặc định — bỏ qua

- Code feature, refactor, review, debug, hỏi đáp kỹ thuật trong repo → **không** đọc `PM_TASK_GUIDE.md`.
- User nhắc MCP / timeline / PM nhưng **chưa** giao task PM cụ thể → **không** tự ý mở guide.
- Agent thấy file trong repo → **không** preload vào context "cho chắc" hoặc "để biết thêm".
- Hoàn thành task **không** qua MCP timeline → **không** áp workflow trong guide (clone task repo, `update_task`, v.v.).

### Chỉ đọc khi user yêu cầu rõ

| Tín hiệu từ user | Hành động |
|------------------|-----------|
| "Làm task PM", "mở task timeline", `update_task`, `timeline_list_projects` | Đọc **toàn bộ** `PM_TASK_GUIDE.md` trong phiên đó, rồi làm theo |
| Gắn `@.agent_rules/PM_TASK_GUIDE.md` hoặc "làm theo PM_TASK_GUIDE" | Đọc và tuân thủ guide |
| User mô tả workflow MCP timeline cụ thể (clone repo task, dự án ACTIVE, đóng task DONE) | Đọc các section liên quan trong guide |

### MUST NOT (dù guide có tồn tại)

- MUST NOT gọi tool MCP timeline chỉ vì guide có trong repo.
- MUST NOT áp quy trình PM (clone/pull repo task, `update_task`, cấu trúc `.wiki/` theo PM) lên công việc **không** phải task PM.
- MUST NOT trộn rule PM với `BASE_RULES` / Superpowers khi user không yêu cầu PM — ưu tiên guide kỹ thuật và skill workflow thông thường.

### Khi không chắc có cần guide không

**Bỏ qua** `PM_TASK_GUIDE.md` và hỏi user một câu ngắn (vd: "Bạn có muốn tôi làm theo workflow task PM trên timeline không?") thay vì tự đọc file ~400 dòng.

---

## Cách dùng `DESIGN_MD_GUIDE.md` — bắt buộc khi dự án có UI

> **Iron Rule:** Khi dự án có yếu tố giao diện (web app, mobile app, dashboard, landing page), agent MUST đọc [`.agent_rules/DESIGN_MD_GUIDE.md`](.agent_rules/DESIGN_MD_GUIDE.md) để biết cách tạo và bảo trì `DESIGN.md` — file mô tả visual identity cho coding agent.

### Khi nào agent BẮT BUỘC đọc `DESIGN_MD_GUIDE.md`

| Tình huống | Hành động bắt buộc |
|-----------|--------------------|
| Dự án mới, có UI | Đọc §1–§3 → tạo `DESIGN.md` với token cơ bản + prose |
| Dự án có sẵn, chưa có `DESIGN.md` | Đọc §6 → trích xuất token từ codebase UI hiện tại → viết `DESIGN.md` |
| Code component UI mới (button, form, card...) | Đọc `DESIGN.md` của dự án → dùng đúng token (màu, font, spacing, bo góc) |
| Review UI | Đối chiếu component với token trong `DESIGN.md` |
| Export design token sang CSS/Tailwind | Đọc §4 → dùng CLI `@google/design.md export` |

### Nguyên tắc cốt lõi (rút từ guide — vẫn MUST đọc full guide)

- **Prose > Token:** Giá trị `#F7F5F2` không nói lên điều gì — prose "warmed xerox stock, never pure white" mới cho agent hiểu **tại sao** và **khi nào** dùng.
- **Specific reference > adjective list:** "1970s graduate lecture handout" tốt hơn "modern, clean, trustworthy".
- **Negative constraints:** Naming the object names the constraints — "printed handout" tự động loại trừ glass morphism, glow, dark mode.
- **`DESIGN.md` MUST commit vào repo** — là living source of truth, không phải doc một lần.
- **Chạy `npx @google/design.md lint`** trước khi commit để validate cấu trúc + contrast ratio.

### Quan hệ với `BASE_RULES.md`

- `BASE_RULES.md` chi phối **cách viết code**.
- `DESIGN_MD_GUIDE.md` chi phối **cách code giao diện** — UI component phải dùng token từ `DESIGN.md`.
- Hai file độc lập, áp dụng song song trong mọi task có touching UI.

---

## Skill Superpowers (chi tiết từng file)

Toàn bộ trong [`.agent_rules/`](.agent_rules/): mỗi skill một file Markdown (tiếng Việt, hành động được). Bản gốc tiếng Anh: [obra/superpowers trên GitHub](https://github.com/obra/superpowers).

**Bắt đầu nhanh:** [`.agent_rules/index.md`](.agent_rules/index.md) → bảng + sơ đồ workflow + mapping công cụ Claude Code → Cursor.

---

## Thứ tự gợi ý khi code feature

1. [`.agent_rules/brainstorming.md`](.agent_rules/brainstorming.md) — spec được duyệt
2. [`.agent_rules/writing-plans.md`](.agent_rules/writing-plans.md) — plan cắt nhỏ, có code & lệnh verify
3. [`.agent_rules/using-git-worktrees.md`](.agent_rules/using-git-worktrees.md) — workspace cô lập (nếu cần)
4. [`.agent_rules/test-driven-development.md`](.agent_rules/test-driven-development.md) — mọi thay đổi code có test fail trước
5. Thực thi: [`.agent_rules/subagent-driven-development.md`](.agent_rules/subagent-driven-development.md) hoặc [`.agent_rules/executing-plans.md`](.agent_rules/executing-plans.md)
6. [`.agent_rules/requesting-code-review.md`](.agent_rules/requesting-code-review.md) / [`.agent_rules/receiving-code-review.md`](.agent_rules/receiving-code-review.md)
7. [`.agent_rules/verification-before-completion.md`](.agent_rules/verification-before-completion.md) — trước mọi claim done
8. [`.agent_rules/finishing-a-development-branch.md`](.agent_rules/finishing-a-development-branch.md)

**Bug:** [`.agent_rules/systematic-debugging.md`](.agent_rules/systematic-debugging.md) trước fix. **Nhiều lỗi độc lập:** [`.agent_rules/dispatching-parallel-agents.md`](.agent_rules/dispatching-parallel-agents.md).

---

## Ghi chú

- **Nguồn trong repo:** [`.agent_rules/`](.agent_rules/) — bản distilled tiếng Việt; agent ưu tiên đọc đây.
- **Upstream:** [Superpowers trên GitHub](https://github.com/obra/superpowers) hoặc plugin Cursor — khi cần nuance đầy đủ bản tiếng Anh.

