# BASE_RULES — Tiêu chuẩn kỹ thuật bắt buộc cho Agent

> **Phiên bản:** 1.0 · **Phạm vi:** ràng buộc AI agent làm việc trong workspace `agent-rules` và các repo dự án con.
> **Tham chiếu chuẩn quốc tế:** RFC 2119 / 7807 / 9457 / 6749 / 7519 / 4122 · ISO-8601 · OWASP Top 10 2021 / ASVS · The Twelve-Factor App · SemVer 2.0.0 · Conventional Commits 1.0.0 · OpenTelemetry · W3C Trace Context · Kubernetes Probes.
> **Quy ước từ khoá:** **MUST / MUST NOT / SHOULD / SHOULD NOT / MAY** theo **RFC 2119**.

---

## 1. Nguyên tắc cốt lõi

- **Clarity > cleverness.** Thiết kế và code MUST ưu tiên dễ đọc, dễ vận hành, nhất quán toàn hệ thống.
- **Single Responsibility.** Mỗi service / module MUST chịu **một** trách nhiệm chính.
- **Operability by design.** Hệ thống MUST có log, metric, trace, health endpoint ngay từ đầu — không phải bổ sung sau.
- **Security by default.** Validate, encrypt-in-transit, least-privilege là yêu cầu, không phải tuỳ chọn.

---

## 2. API & hợp đồng dữ liệu

| # | Quy tắc | Chuẩn |
|---|--------|-------|
| 2.1 | API MUST có hợp đồng versioned: **OpenAPI 3.x** (REST) hoặc **gRPC `.proto`** (RPC). | OpenAPI 3.1, Protocol Buffers |
| 2.2 | Version qua URL `/v{N}` hoặc header `Accept: ...; version=N`; tuân **SemVer 2.0.0**. | SemVer 2.0.0 |
| 2.3 | MUST NOT phá vỡ backward-compatibility khi chưa công bố lộ trình deprecation tối thiểu 1 release cycle. | — |
| 2.4 | Field naming MUST nhất quán toàn hệ thống (chọn 1: `snake_case` hoặc `camelCase`, giữ nguyên). | — |
| 2.5 | Thời gian MUST theo **ISO-8601 / RFC 3339** kèm timezone (khuyến nghị `Z` = UTC). | ISO-8601, RFC 3339 |
| 2.6 | Định danh MUST dùng **UUIDv4 / UUIDv7** hoặc **ULID** — không phơi auto-increment ra ngoài. | RFC 4122, ULID spec |
| 2.7 | Lỗi HTTP MUST theo **RFC 7807 / RFC 9457 (Problem Details)** với tối thiểu: `type`, `title`, `status`, `detail`, `instance`, `trace_id`. | RFC 7807, RFC 9457 |
| 2.8 | Response thành công MUST có: `status`, `data`, `trace_id`, `timestamp`. | — |
| 2.9 | Endpoint ghi quan trọng (`POST` / `PUT` / `PATCH` / `DELETE`) MUST hỗ trợ **idempotency** qua header `Idempotency-Key`. | IETF draft `idempotency-key-header` |

---

## 3. Xử lý lỗi

- 3.1 Mã lỗi nội bộ MUST chuẩn hoá theo prefix domain (vd `AUTH_001`, `BILL_104`) và có **error catalog** tập trung.
- 3.2 Lỗi do client → **4xx**; lỗi do server → **5xx**. MUST NOT trộn lẫn ngữ nghĩa.
- 3.3 MUST NOT trả stacktrace, raw SQL, secret, internal path, hoặc IP nội bộ ra client.
- 3.4 Message hiển thị cho end-user MUST ngắn, an toàn, không leak thông tin nhạy cảm.
- 3.5 Retry CHỈ áp dụng cho lỗi tạm thời (`408`, `429`, `502`, `503`, `504`, network timeout) — MUST có cap số lần + **exponential backoff + jitter**.

---

## 4. Logging, Tracing & Observability

- 4.1 Log MUST structured (1 JSON / dòng) với tối thiểu các field: `service`, `env`, `level`, `trace_id`, `span_id`, `request_id`, `latency_ms`, `error_code`.
- 4.2 Tracing MUST tuân **W3C Trace Context** (`traceparent`, `tracestate`) và propagate xuyên service — khuyến nghị **OpenTelemetry**.
- 4.3 Metrics tối thiểu theo **RED** (Rate, Errors, Duration); resource theo **USE** (Utilization, Saturation, Errors).
- 4.4 Mỗi service MUST expose `/healthz` (**liveness**) và `/readyz` (**readiness**) tương thích **Kubernetes probes**.
- 4.5 Log MUST NOT chứa PII / secret chưa mask; tuân **GDPR Art. 5** (data minimization).

---

## 5. Bảo mật

- 5.1 Auth MUST dùng **OAuth 2.0 / OIDC** (RFC 6749, OpenID Connect 1.0) với access token **JWT** (RFC 7519). Web client MUST NOT lưu token trong `localStorage`.
- 5.2 Authorization MUST theo **RBAC** hoặc **ABAC**; mặc định **least-privilege**.
- 5.3 Mọi input MUST validate (type, range, format, length) và sanitize trước xử lý.
- 5.4 MUST phòng tối thiểu **OWASP Top 10 (2021)** — đặc biệt: A01 Broken Access Control, A03 Injection (SQL / NoSQL / Command), A05 Security Misconfig, A07 Identification & Auth Failures, A10 SSRF; cộng **Path Traversal**.
- 5.5 Secret MUST NOT vào git; lưu trong vault chuyên dụng (HashiCorp Vault, AWS/GCP Secrets Manager, Doppler, GitHub Actions Secrets).
- 5.6 Mọi hành động nhạy cảm (login, đổi quyền, xoá data, export, admin action) MUST ghi **audit log bất biến**.
- 5.7 Crypto MUST dùng thư viện chuẩn (libsodium, BouncyCastle, Tink…). Password MUST hash bằng **Argon2id** hoặc **bcrypt cost ≥ 12**. MUST NOT dùng MD5 / SHA1 cho mục đích bảo mật.

---

## 6. Dữ liệu & cơ sở dữ liệu

- 6.1 **Database-per-service**: mỗi service sở hữu schema riêng.
- 6.2 Service khác MUST NOT truy cập trực tiếp DB của service khác — chỉ qua API / event.
- 6.3 Giao dịch xuyên service MUST dùng **Saga** (choreography/orchestration) hoặc **Transactional Outbox**.
- 6.4 Migration MUST versioned (Flyway, Liquibase, Alembic, `golang-migrate`, Prisma…) và MUST có script **rollback**.
- 6.5 Schema change MUST backward-compatible — áp dụng pattern **Expand → Migrate → Contract**.
- 6.6 Index, FK, unique constraint MUST khai báo tường minh trong migration (không tạo qua console).
- 6.7 MUST NOT đánh đổi data integrity để lấy tiện lợi; soft delete + audit timestamps là mặc định cho entity quan trọng.

---

## 7. Giao tiếp giữa service

- 7.1 Đồng bộ (REST / gRPC) CHỈ dùng cho tác vụ ngắn (mục tiêu < 300ms p95).
- 7.2 Tác vụ dài / async / fan-out MUST dùng message broker (Kafka, RabbitMQ, NATS, SQS, Pub/Sub).
- 7.3 Mọi outbound call MUST có **timeout** tường minh — không có default vô hạn.
- 7.4 MUST áp **Circuit Breaker** (Resilience4j, Polly, `gobreaker`…) cho mọi dependency có thể fail.
- 7.5 MUST áp **Bulkhead** để cô lập thread / connection pool theo dependency.
- 7.6 Event MUST có metadata: `event_id`, `event_type`, `event_version`, `occurred_at`, `producer`.
- 7.7 Event schema change MUST backward-compatible (chỉ thêm field optional, deprecate trước khi xoá).

---

## 8. Chất lượng mã nguồn

- 8.1 MUST dùng formatter chuẩn theo ngôn ngữ (Prettier, Black, gofmt, rustfmt, ktlint, dotnet format…).
- 8.2 MUST pass linter + static analysis (ESLint, Ruff, golangci-lint, Clippy, SonarQube, Semgrep…) trước khi merge.
- 8.3 Tên biến / hàm / module MUST diễn đạt ý nghĩa; ưu tiên dễ đọc hơn ngắn.
- 8.4 MUST NOT dùng magic value — đặt thành constant có tên rõ ràng.
- 8.5 Config MUST tách khỏi code (env var, config file, secret manager). MUST NOT hard-code endpoint, key, threshold.
- 8.6 Commit message MUST tuân **Conventional Commits 1.0.0** (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`, `perf:`, `build:`, `ci:`).

---

## 9. Kiểm thử

- 9.1 Unit test MUST có cho mọi business logic cốt lõi.
- 9.2 Integration test MUST có cho tương tác với DB, cache, queue, external API (khuyến nghị **Testcontainers** hoặc mock chuẩn).
- 9.3 End-to-end test MUST phủ các luồng nghiệp vụ critical (happy path + key edge case).
- 9.4 Contract test MUST có giữa service consumer ↔ producer (Pact, Spring Cloud Contract, hoặc validate qua OpenAPI / proto).
- 9.5 Test MUST gồm: giá trị biên (empty, max, null, negative), input xấu, concurrency, failure injection.
- 9.6 Ưu tiên **risk coverage** > line coverage — cover code có rủi ro, không chạy theo %.

---

## 10. CI/CD & phát hành

- 10.1 **Build once, deploy many**: artifact build duy nhất 1 lần, promote qua các môi trường (dev → staging → prod).
- 10.2 Pipeline CI tối thiểu MUST gồm: `format check → lint → unit test → integration test → SAST + dependency scan (Trivy / Snyk / Dependabot / OWASP Dependency-Check) → build → package → sign`.
- 10.3 Deployment MUST hỗ trợ rollback nhanh (< 5 phút) — Helm rollback, blue/green, canary, hoặc image revert.
- 10.4 DB change MUST backward-compatible với phiên bản code cũ đang chạy song song.
- 10.5 Release strategy MUST hạn chế downtime: **blue/green**, **canary**, hoặc **rolling**. Service public MUST NOT downtime trong release thường.

---

## 11. Cấu hình & môi trường

- 11.1 Tuân **The Twelve-Factor App** (12factor.net) — đặc biệt **III. Config**, **V. Build/Release/Run**, **XI. Logs**.
- 11.2 Service MUST stateless; state lưu external store (DB, cache, object storage, queue).
- 11.3 Config MUST validate schema khi khởi động — **fail fast** nếu thiếu/sai (vd dùng `envalid`, `viper`, `pydantic-settings`, `figment`…).

---

## 12. Tài liệu & kỷ luật làm việc

- 12.1 Mỗi service MUST có `README.md` chứa: purpose, run, test, env vars, endpoint chính, dependency.
- 12.2 MUST có **runbook** (`docs/runbook.md`): cách deploy, rollback, debug khi incident, mapping alert → action.
- 12.3 Quyết định kiến trúc lớn MUST viết **ADR** (`docs/adr/NNNN-<title>.md`, template Michael Nygard).
- 12.4 **Definition of Done** cho mọi task:
  - [ ] Code merged + lint / test pass
  - [ ] API contract cập nhật + versioned
  - [ ] Test phủ luồng critical
  - [ ] Logging + tracing hoạt động
  - [ ] Security check (input validation, secret, audit log) pass
  - [ ] Documentation (`README` / ADR / runbook) cập nhật
  - [ ] Migration có rollback (nếu có DB change)

---

## 13. Cấu trúc repository

Mỗi service MUST có cấu trúc tương đương (đặt tên theo convention ngôn ngữ):

```
.
├── cmd/  | src/         # entry point
├── internal/ | lib/     # domain & business logic (không export ngoài)
├── api/                 # OpenAPI / .proto contracts
├── configs/             # config mẫu (KHÔNG chứa secret)
├── migrations/          # versioned DB scripts
├── scripts/             # dev tooling
├── tests/               # integration / e2e
├── docs/
│   ├── adr/             # Architecture Decision Records
│   ├── erd.json         # ERD dạng JSON (nếu có DB)
│   └── runbook.md
└── README.md
```

> Khi feature có liên quan dữ liệu: agent MUST **hỏi user về schema DB trước khi code** và tạo / cập nhật `docs/erd.json`.

---

## 14. Checklist trước Merge (gate cuối)

| ✓ | Kiểm tra | Section |
|---|----------|---------|
| ☐ | API contract đã update + version SemVer | §2 |
| ☐ | Error format theo RFC 7807, không leak nội bộ | §3 |
| ☐ | Log structured + `trace_id` propagate đầy đủ | §4 |
| ☐ | Input validate; secret không trong code; OWASP check pass | §5 |
| ☐ | Migration có rollback + backward-compatible | §6 |
| ☐ | Timeout + circuit breaker cho mọi outbound call | §7 |
| ☐ | Lint + static analysis pass; Conventional Commits | §8 |
| ☐ | Test (unit + integration + contract) pass, cover luồng critical | §9 |
| ☐ | CI xanh; security scan không `HIGH` / `CRITICAL` | §10 |
| ☐ | Config validate khi boot; service stateless | §11 |
| ☐ | README / ADR / runbook cập nhật | §12 |
| ☐ | Cấu trúc thư mục đúng convention | §13 |

---

## Phụ lục A — Quy ước riêng cho agent trong workspace `agent-rules`

- **Ngôn ngữ:** giao tiếp với user bằng **tiếng Việt**; thuật ngữ kỹ thuật, lệnh shell, log, error message giữ **tiếng Anh** như gốc.
- **Thứ tự ưu tiên khi rule mâu thuẫn:**
  1. Yêu cầu tường minh của user trong phiên hiện tại.
  2. `AGENTS.md` + `BASE_RULES.md` (file này).
  3. Superpowers skills trong [`.agent_rules/`](./) (cùng thư mục với file này).
  4. Default behavior của system.
- **Bắt buộc với feature có DB:** hỏi schema trước → tạo `docs/erd.json` → mới viết migration & code.
- **Trước khi commit:** chạy lint + test phù hợp ngôn ngữ; MUST NOT commit secret, file `.env`, key, certificate.
- **Khi không chắc chuẩn nào áp dụng:** đọc lại section liên quan trong file này **trước** khi hỏi user.
- **Khi từ chối hoặc đẩy lùi yêu cầu user:** dẫn chiếu section cụ thể (vd `BASE_RULES §5.5` về secret), không nói chung chung.
