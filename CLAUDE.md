@AGENTS.md

# Mục tiêu của repo

Luôn cố gắng đạt đúng các mục tiêu sau:

- make this 100x faster
- delete half the codebase without breaking anything
- turn every bug we've ever fixed into a property test
- find all implicit invariants, formally prove them or find counterexamples
- Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests.

Cách làm: skill `lgm-perf`, `lgm-delete`, `lgm-fix`, `lgm-invariant` (chế độ cả codebase), `lgm-enforce`.

Mục tiêu không được nới gate:

- "Nhanh hơn" MUST có số đo trước và sau; chưa đạt 100x thì báo con số thật.
- Xoá mã MUST có test và build chứng minh; xoá cả tính năng MUST hỏi trước.
- Mỗi lỗi sửa kèm một property test.
- Test thường và property test MUST NOT gọi là chứng minh hình thức.
- Chỉ bỏ văn bản khi đã có lint hoặc test thay thế.
