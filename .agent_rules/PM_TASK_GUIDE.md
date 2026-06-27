## Available Tools

| Tool | Description | Required params |
|------|-------------|----------------|
| `timeline_list_projects` | Liệt kê dự án user có task (hoặc mọi dự án nếu SUPER_ADMIN) — lấy `project_id` | none |
| `timeline_list_my_open_tasks` | Task chưa hoàn thành (không DONE/CANCELLED) của đúng user API key (assignee hoặc member) trong project_id | `project_id` |
| `get_issue` | Issue + linked tasks detail | `issue_id` |
| `create_discussion` | Create new discussion | `project_id`, `title`, `body` |
| `create_discussion_comment` | Create comment (thread) | `discussion_id`, `content` |
| `create_ba_item` | Create BA item | `project_id`, `data` |
| `cancel_task` | Cancel task | `task_id` |
| `update_task` | Cập nhật task (title/description/status/priority/assignee/due) — dùng để đánh dấu DONE | `task_id`, `status` |
| `update_discussion` | Cập nhật thảo luận (author hoặc SUPER_ADMIN) | `discussion_id`, `title` |
| `update_ba_item` | Cập nhật mục BA | `ba_item_id`, `title` |
| `add_discussion_heart` | Like discussion | `discussion_id` |

## Projects (từ MCP `timeline_list_projects`, cập nhật 2026-05-16 02:27)

| `project_id` | Tên | Mô tả | Status | Vị trí source code | GitHub URL |
|--------------|-----|-------|--------|-------------------|------------|
| `f722725a-8c8d-4cf3-a1e6-92b18f89f881` | AI OCR | AI OCR | PLANNING | — | — |
| `ffde0506-caf6-4ad4-8121-f349483e40fb` | AI SMARTHOME | AI SMARTHOME | PLANNING | — | — |
| `c19e730f-df8f-492b-88d5-817f380618b1` | AI_CONGVAN | — | PLANNING | — | — |
| `29d86029-60c3-4df8-b5e9-e1649cfdaa20` | ALOGOLF | ALOGOLF | PLANNING | — | — |
| `87d11ccb-33c3-4e9b-8d05-15975ccd9f21` | **DSOFT PM** | **DSOFT PM** | **ACTIVE** | `/home/dongocquy/pm.dtgsoft.vn` | `https://github.com/dongocquy/timeline.dtgsoft.vn.git` |
| `da65f923-169c-4c49-abad-efe78f7b1e22` | DSOHA | DSOHA | PLANNING | — | — |
| `1f7e6e24-e8e2-470b-8303-9410d8d92021` | DTG AI AGENT | DTG AI AGENT | PLANNING | — | — |
| `b5bb4e54-9dd0-48f3-bd69-3fc8ecb0c48b` | DTG HOMEPAGE | DTG HOMEPAGE | PLANNING | — | — |
| `c1510001-aeeb-4272-8df2-e8adfe5ba50f` | DTG IoT Hub | DTG IOT PLATFORM | PLANNING | — | — |
| `2ed7e19d-0425-46d3-8ad9-5f0b55a919f4` | KIOSK AI | KIOSK AI | PLANNING | — | — |

**Keywords (một số dự án):** AI SMARTHOME — `AI AGENT VOICE`, `SMART HOME`, `NO INTERNET`; DSOFT PM — `docker`.

> **Ghi chú:** Bảng trên phản ánh quyền của API key hiện tại. Để làm mới, gọi lại `timeline_list_projects`. Các tool đọc chi tiết dự án (ví dụ thống kê, thành viên) dùng `project_id` từ bảng này.

## LLM Wiki — Tri thức tích lũy theo dự án

Mỗi dự án có source code sẽ có thư mục `.wiki/` trong repo — đây là **LLM Wiki** (theo pattern của Andrej Karpathy): một kho tri thức markdown do agent tự động xây dựng và bảo trì qua từng task. Mục đích: agent không phải "khám phá lại" dự án mỗi lần vào làm task mới — kiến thức được biên soạn một lần, tích lũy theo thời gian.

### Cấu trúc `.wiki/`

```
.wiki/
├── index.md              # Tổng quan + mục lục toàn bộ wiki (đọc đầu tiên mỗi phiên)
├── architecture.md       # Kiến trúc: stack, module tree, data flow, dependency
├── patterns.md           # Pattern lặp lại: bug pattern, code convention, giải pháp mẫu
├── decisions.md          # Quyết định quan trọng + lý do (ADR-style)
└── tasks/                # Ghi chép từng task đã hoàn thành
    └── <issue-id>.md     # Mỗi task một file: vấn đề, giải pháp, bài học
```

### Nguyên tắc

- `.wiki/` **không được gitignore** — commit cùng repo dự án, mỗi commit code đi kèm commit wiki.
- Agent **không xóa** nội dung cũ trong wiki, chỉ **bổ sung và cập nhật**.
- Ngôn ngữ linh hoạt: insight/conclusion bằng tiếng Việt, code/log/error messages giữ nguyên tiếng Anh. Ưu tiên rõ ràng hơn đồng nhất ngôn ngữ.
- Mỗi file wiki có **YAML frontmatter** với ít nhất `date` và `task_ids` (danh sách task đã đóng góp vào file đó).
- `index.md` là file quan trọng nhất: nó cho phép agent nắm toàn cảnh wiki trong một lần đọc, không cần duyệt từng file.
- **Archive:** Task > 6 tháng tuổi (tính từ ngày hoàn thành) được chuyển từ `tasks/` sang `tasks/archive/`. Nếu chưa có thư mục này, tạo nó. Không xóa file cũ — chỉ di chuyển.

---

## Workflow mặc định

> API key đã gắn với user cụ thể — `timeline_list_projects` tự động trả về dự án có task giao cho user đó.

### Khi thực hiện task từ MCP:

> **Nguyên tắc xuyên suốt:**
> - Luôn bắt đầu bằng `timeline_list_projects` để lấy danh sách dự án mới nhất.
> - Sau mỗi task, tự động kiểm tra lại toàn bộ dự án ACTIVE — không dừng khi mới làm xong 1 task.
> - **Không hỏi lại — dù task lớn hay nhỏ, tự động thực hiện toàn bộ.**
> - Khi gặp lỗi (git conflict, build fail, push reject), cố gắng xử lý trước khi báo cáo.

Ở **vòng ngoài** (cấp project), lần lượt xử lý từng dự án ACTIVE. Vòng lặp kết thúc khi không còn dự án nào có task mở.

---

#### Vòng ngoài: Xử lý từng dự án ACTIVE

1. **Gọi `timeline_list_projects`** — lấy danh sách dự án + `status`, `githubUrl`, `agentTooltipSourcePath`.
2. **Cập nhật bảng Projects trong AGENTS.md** — đồng bộ dữ liệu MCP mới nhất.
3. **Lọc dự án ACTIVE**. Với mỗi dự án ACTIVE:

   ---

   #### a. Đồng bộ source code (nếu có GitHub URL)

   - `timeline_list_projects` có trường `githubUrl` và `agentTooltipSourcePath`.
   - Nếu **có `githubUrl`**:
     - Chưa có thư mục local → `git clone <githubUrl>` vào `agentTooltipSourcePath` (hoặc `/home/dongocquy/<tên-dự-án>` nếu path không có).
     - Đã có thư mục local → `git fetch origin && git pull origin develop`.
     - Nếu `git pull` bị **conflict** → `git merge --abort`, báo conflict, chuyển sang dự án khác.
   - Nếu **không có `githubUrl`**: đồng bộ không thể thực hiện — vẫn tiếp tục xử lý task bên dưới.

   #### b. Lấy danh sách task mở

   Gọi `timeline_list_my_open_tasks(project_id)`.
   - Nếu không có task nào → chuyển sang dự án ACTIVE tiếp theo.

   #### c. Với mỗi task, xử lý tuần tự như bên dưới

   ---

   #### Vòng trong: Xử lý từng task

   **c1. Đọc chi tiết task**

   - Nếu task có trường `issue_id` (từ dữ liệu `timeline_list_my_open_tasks`) → gọi `get_issue(issue_id)` để lấy mô tả đầy đủ, tiêu đề, trạng thái, các linked tasks.
   - Nếu task **không có** `issue_id` (standalone task, không gắn với issue nào) → dùng `title` và `description` có sẵn từ `timeline_list_my_open_tasks` làm mô tả task.

   **c2. Đánh giá khả thi**

   | Dự án có source code? | Task cần code? | Hành động |
   |---|---|---|
   | Có (đã clone/pull ở bước a) | Có hoặc không rõ | Làm bình thường |
   | Có | Không (tài liệu, review, họp) | Làm trên PM trực tiếp, không cần cd vào code |
   | **Không có** `githubUrl` | Cần code | **Không thể thực hiện** — ghi chú lý do, skip |
   | **Không có** `githubUrl` | Không cần code | Làm trên PM trực tiếp |

   > **Cách xác định "task cần code":** đọc mô tả issue — nếu có từ khoá "viết code", "implement", "fix bug", "thêm tính năng", "sửa lỗi", hoặc đề cập file/tên module → cần code.

   **c3. Vào source code (nếu task cần code)**

   ```bash
   cd <vị-trí-source-code>
   git checkout develop
   git pull origin develop
   ```
   - Nếu `develop` chưa tồn tại: `git checkout -b develop` (branch đầu tiên).
   - **Feature branch (khuyến nghị):** với task phức tạp, tạo branch tạm:
     ```bash
     git checkout -b feat/<issue-id>-<slug>
     ```
     Sau khi hoàn thành merge vào develop rồi xoá branch tạm.

   **c4. Đọc LLM Wiki và AGENTS.md của dự án**

   Sau khi cd vào source code:
   - **Đọc `.wiki/index.md`** (nếu tồn tại) — để nắm kiến thức tích lũy về dự án: kiến trúc, pattern, quyết định, bài học từ task trước. Nếu cần chi tiết hơn, đọc thêm `.wiki/architecture.md` hoặc `.wiki/patterns.md`.
   - **Nếu `.wiki/` chưa tồn tại** → tạo và auto-populate từ cấu hình dự án:
     1. Tạo cấu trúc thư mục `.wiki/` (index.md, architecture.md, patterns.md, decisions.md, tasks/).
     2. Đọc các file cấu hình dự án để lấy thông tin kiến trúc ban đầu:
        - `package.json` → danh sách dependency JavaScript/Node
        - `Cargo.toml` → tên crate + dependency Rust
        - `pyproject.toml` / `requirements.txt` → dependency Python
        - `go.mod` → module + dependency Go
        - `composer.json` → dependency PHP
        - `docker-compose.yml` → services, ports
        - `Dockerfile` → base image, build steps
        - `Makefile` / `justfile` → tasks, build commands
     3. Dùng thông tin đó viết draft `architecture.md`: stack chính, module tree (từ `ls src/` hoặc tương đương), data flow sơ bộ, các dependency chính.
     4. Viết `index.md` với tên dự án, stack, cấu trúc thư mục sơ bộ.
     5. Để `patterns.md` và `decisions.md` trống (sẵn sàng cho task đầu tiên).
   - **Đọc `AGENTS.md`** của dự án (nếu có) — các hướng dẫn trong đó bổ sung cho workflow này. Nếu có nội dung mâu thuẫn, **AGENTS.md này (agent-rules) làm chuẩn**, bỏ qua nội dung trái ngược trong AGENTS.md của dự án.

   **c5. Thực hiện task**

   Làm theo mô tả issue và hướng dẫn từ AGENTS.md của dự án. Dùng `create_task` (durable task của agent) để theo dõi tiến độ nếu cần.

   **c6. Kiểm tra build**

   Chạy lệnh phù hợp với tech stack (Node: `npm run build`, Rust: `cargo build`, Docker: `docker build`, Python: `python -m pytest`).
   - **Nếu build OK** → sang bước c7.
   - **Nếu build lỗi** → sửa lỗi, build lại. Lặp tối đa 3 lần. Nếu vẫn lỗi → ghi chú và báo cáo.

   **c7. Cập nhật LLM Wiki**

   Ghi lại bài học từ task vừa hoàn thành vào `.wiki/` của dự án — **3 bước bắt buộc**:

   **Bước 1 — Tạo task record**

   Tạo `.wiki/tasks/<issue-id>.md` (hoặc `<task-id>.md` nếu không có issue_id):
   ```markdown
   ---
   date: <YYYY-MM-DD>
   task_id: <task-id>
   issue_id: <issue-id>  # nếu có
   ---
   # <tiêu-đề-task>

   ## Vấn đề
   <mô-tả-1-2-câu>

   ## Giải pháp
   <cách-đã-làm, ngắn-gọn>

   ## File thay đổi
   - <danh-sách-file-quan-trọng>

   ## Bài học
   - <insight-1>
   - <insight-2>
   ```

   **Bước 2 — Cập nhật các file tổng hợp (nếu cần)**

   Duyệt qua 3 file dưới đây, chỉ ghi entry mới khi **có thay đổi thực sự** (không ghi nếu không liên quan):

   **`patterns.md`** — mỗi entry theo format:
   ```markdown
   ## <YYYY-MM-DD>: <tên-pattern>
   - **Loại:** bug | convention | solution
   - **Dấu hiệu:** <cách nhận biết pattern này>
   - **Giải pháp:** <cách xử lý>
   - **Liên quan:** <issue-id>
   ```

   **`architecture.md`** — cập nhật nếu có thay đổi kiến trúc (module mới, dependency mới, refactor lớn). Ghi thay đổi trực tiếp vào phần liên quan, không append toàn bộ nội dung cũ.

   **`decisions.md`** — mỗi entry theo format:
   ```markdown
   ## <YYYY-MM-DD>: <tiêu-đề-quyết-định>
   - **Bối cảnh:** <tại sao cần quyết định>
   - **Quyết định:** <chọn gì>
   - **Lý do:** <tại sao chọn vậy, không chọn phương án khác>
   - **Hệ quả:** <ảnh hưởng đến codebase>
   - **Liên quan:** <issue-id>
   ```

   **Bước 3 — Cập nhật `index.md`**

   Luôn thực hiện, không skip:
   - Thêm task mới vào mục "Recent tasks"
   - Cập nhật mục lục nếu có file wiki mới
   - Sửa phần tổng quan nếu hiểu biết về dự án thay đổi đáng kể

   > **Kiểm tra:** Trước khi chuyển sang bước c8, đọc lại `index.md` và xác nhận nó phản ánh đúng trạng thái hiện tại của wiki. Nếu chưa đúng, sửa ngay.

   **Archive (chạy mỗi tháng hoặc khi number of task files > 30):**

   Duyệt `.wiki/tasks/`, tìm file có `date` trong YAML frontmatter > 6 tháng (tính từ hôm nay):
   ```bash
   mkdir -p .wiki/tasks/archive
   # Di chuyển từng file cũ vào .wiki/tasks/archive/
   ```
   Không xóa file gốc — chỉ `git mv`. Đồng thời cập nhật `index.md` để link đến archive thay vì task file cũ.

   > **Nguyên tắc khi viết wiki:** Viết ngắn gọn, tập trung vào điều agent tương lai **cần biết để làm task nhanh hơn**. Không kể lể quá trình, không sao chép nguyên văn code. Mỗi file wiki là một **artifact tích lũy** — càng nhiều task, wiki càng có giá trị.

   **c8. Commit và push (bao gồm .wiki/)**

   ```bash
   git add .
   git commit -m "<issue-id>: <mô-tả-ngắn>"
   git push origin HEAD
   ```
   - `git add .` sẽ tự động include `.wiki/` (vì thư mục này không bị gitignore).
   - Nếu **push bị reject** (remote có commit mới): `git pull --rebase origin develop` + resolve conflicts + `git push origin HEAD`.
   - Nếu dùng feature branch: push lên branch đó, tạo PR/MR, merge vào develop.

   **c9. Đánh dấu DONE trên PM**

   Gọi MCP `update_task(task_id, status="DONE")`.

   ---

4. **Quay lại bước 1** — `timeline_list_projects` — kiểm tra còn dự án ACTIVE nào có task mới không. Lặp đến khi không còn.

> **Ghi chú:** Mỗi lần quay lại bước 1 là một chu kỳ độc lập. Agent không giữ trạng thái giữa các chu kỳ — `timeline_list_projects` luôn trả về dữ liệu mới nhất.

---

## Superpowers Skills — Nâng cao chất lượng thực thi task

Superpowers ([obra/superpowers](https://github.com/obra/superpowers)) được **distill** thành 13 file trong `.agent_rules/` (xem [`index.md`](index.md)). Mục này hướng dẫn tích hợp vào workflow PM phía trên.

### Cách đọc skill

**Cursor / agent trong workspace agent-rules:** đọc `.agent_rules/<skill>.md` (vd [`brainstorming.md`](brainstorming.md)) — **ưu tiên**, không cần thư mục `superpowers/` trong repo.

**DeepSeek TUI:** `read_file` vào `.agent_rules/<skill>.md`, hoặc `load_skill` nếu đã cài skill từ upstream.

Luôn đọc skill **mỗi lần dùng** — file có thể đã được cập nhật.

### Bảng tương thích

| Skill | Tương thích | Ghi chú |
|-------|-------------|---------|
| `brainstorming` | ✅ | Thiết kế trước khi code. Dùng cho mọi task sáng tạo. |
| `writing-plans` | ✅ | Viết plan chi tiết. Dùng khi task có ≥ 3 bước. |
| `subagent-driven-development` | ⚠️ | Dùng `agent_open` thay `Task`. Prompt templates giữ nguyên. |
| `executing-plans` | ✅ | Fallback khi không muốn dùng subagent. |
| `dispatching-parallel-agents` | ⚠️ | Dùng `agent_open` song song thay `Task`. |
| `requesting-code-review` | ⚠️ | Dispatch reviewer qua `agent_open` với template từ `code-reviewer.md`. |
| `receiving-code-review` | ✅ | Thuần behavioral. Verify trước khi implement. |
| `using-git-worktrees` | ⚠️ | Chỉ dùng git fallback (Step 1b), không có native tool. |
| `finishing-a-development-branch` | ✅ | Toàn bộ là git commands. |
| `systematic-debugging` | ✅ | Root cause tracing 4 pha. Dùng khi gặp bug/test fail. |
| `test-driven-development` | ✅ | Red-green-refactor. Dùng cho mọi task code. |
| `verification-before-completion` | ✅ | Không claim done khi chưa chạy verify. |
| `writing-skills` | ✅ | Meta-skill. Viết skill mới cho DeepSeek TUI. |
| `using-superpowers` | ❌ | Bootstrap plugin — không có cơ chế hook trong DeepSeek TUI. **Không dùng.** |

> **Chú thích:** ⚠️ = dùng được nhưng cần điều chỉnh (thay `Task` → `agent_open`, thay `Skill` tool → `load_skill`).

### Workflow nâng cao với Superpowers

Khi thực hiện bước **c5 (Thực hiện task)**, pipeline mở rộng như sau:

```
c5. Thực hiện task
│
├── Task cần code, có tính sáng tạo (feature mới, thay đổi behavior)?
│   │
│   ├── [brainstorming] → Load skill, khám phá context, hỏi user,
│   │   │                 thiết kế, viết spec → user duyệt
│   │   │
│   │   ├── [writing-plans] → Viết implementation plan chi tiết
│   │   │
│   │   └── [subagent-driven-development] → Dispatch từng task qua agent_open,
│   │       │                                spec review → code quality review,
│   │       │                                continuous execution
│   │       │
│   │       └── Hoặc [executing-plans] nếu không muốn subagent
│   │
│   ├── Task đơn giản (fix bug, sửa nhỏ)?
│   │   ├── [systematic-debugging] nếu là bug → root cause trước
│   │   └── [test-driven-development] → test trước, code sau
│   │
│   └── Sau mỗi task code → [requesting-code-review] (nếu phức tạp)
│       └── [receiving-code-review] khi có feedback
│
├── Trước khi kết thúc task
│   └── [verification-before-completion] → Chạy verify, đọc output, mới claim DONE
│
└── Git workflow (khi làm việc trên feature branch)
    ├── [using-git-worktrees] → Tạo worktree cách ly (git fallback)
    └── [finishing-a-development-branch] → Test → Menu 4 options → Cleanup
```

### Nguyên tắc Superpowers cốt lõi

Những nguyên tắc này áp dụng **xuyên suốt** mọi task, không chỉ khi load skill:

| Nguyên tắc | Nguồn | Mô tả |
|-----------|-------|-------|
| **Không code khi chưa có design** | brainstorming | HARD-GATE — kể cả task "đơn giản". Design có thể ngắn nhưng phải có. |
| **Không code khi chưa có test fail** | TDD | Iron Law — viết production code trước test là phải xóa đi làm lại. |
| **Không fix khi chưa tìm root cause** | systematic-debugging | Symptom fix = thất bại. Pha 1 (điều tra) xong mới được đề xuất fix. |
| **Không claim done khi chưa verify** | verification | Chạy lệnh verify trong chính message đó, đọc output, rồi mới claim. |
| **Không performative agreement** | receiving-code-review | Không "You're absolutely right!", không "Thanks!". Xác nhận kỹ thuật hoặc push back. |
| **Subagent per task, context biệt lập** | subagent-driven-dev | Mỗi subagent chỉ nhận đúng context cần, không kế thừa session history. |
| **Continuous execution** | subagent-driven-dev | Không dừng hỏi "có nên tiếp tục không?" giữa các task. Chạy hết plan. |

### Ánh xạ tool DeepSeek TUI

| Superpowers gốc (Claude Code) | DeepSeek TUI tương đương |
|-------------------------------|--------------------------|
| `Task` / `TaskOutput` | `agent_open` + `agent_eval` |
| `Skill` tool | `load_skill` |
| `TodoWrite` | `checklist_write` |
| `Bash` | `task_shell_start` + `task_shell_wait` |
| `Read` | `read_file` |
| `EnterWorktree` (native) | Không có → dùng git fallback |
| `/plugin install` | Plugin Superpowers hoặc file trong `.agent_rules/` |

### Lưu ý

- **Skill path (agent-rules):** `.agent_rules/<tên-skill>.md`. Upstream đầy đủ: `https://github.com/obra/superpowers/tree/main/skills/<tên>/`.
- **Prompt templates:** Các file `implementer-prompt.md`, `spec-reviewer-prompt.md`, `code-quality-reviewer-prompt.md`, `code-reviewer.md` — khi dùng với `agent_open`, chuyển nội dung template thành prompt parameter. Giữ nguyên logic, thay tên tool.
- **Plan/Spec path:** Superpowers mặc định lưu vào `docs/superpowers/plans/` và `docs/superpowers/specs/`. Khi làm task PM, ta lưu vào `.wiki/` của dự án để tích hợp với LLM Wiki. Nếu task lớn cần spec/plan riêng, tạo trong `.wiki/specs/` và `.wiki/plans/`.
- **Worktree:** Luôn dùng `git worktree` fallback. Thư mục `.worktrees/` phải có trong `.gitignore`.
- **Skill priority:** AGENTS.md này (agent-rules) là authority cao nhất. Nếu skill superpowers mâu thuẫn với workflow PM, workflow PM thắng.

---

## Nhật ký hoạt động

| Thời gian | Task ID | Mô tả | Kết quả |
|-----------|---------|-------|---------|
| 2026-05-15 18:27 | `04bb6ffb` | Refactor UI toàn bộ: Indigo/Emerald theme, Floating Glass Sidebar, Bento Grid Dashboard, Framer Motion, Modal footer | ✅ DONE — 7 files, merged to develop |
| 2026-05-15 20:44 | `bbe20d30` | Default Hạn chot 24h khi tạo task (UI + API + MCP) | ✅ DONE — 4 files: datetime-local, actions/tasks, API route, queries |
| 2026-05-15 20:44 | `2732d976` | Đồng nhất UI: modal full-screen, sidebar theme-aware, Issue dropdown menu, collapse giữa | ✅ DONE — 4 files: Modal, Sidebar, globals.css, IssuesPanel |
| 2026-05-16 02:28 | — | Chu kỳ tự động: sync source DSOFT PM, kiểm tra task | ✅ Không có task mở — 1 ACTIVE (DSOFT PM), 9 PLANNING |
