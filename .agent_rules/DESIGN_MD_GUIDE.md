# DESIGN.md Guide — Mô tả visual identity cho coding agent

> **Nguồn:** [google-labs-code/design.md](https://github.com/google-labs-code/design.md) · **Version:** `alpha`
> **Mục đích:** Hướng dẫn agent tạo và bảo trì file `DESIGN.md` trong dự án — mô tả hệ thống thiết kế (visual identity) cho AI coding agent.

---

## 1. DESIGN.md là gì

`DESIGN.md` là file Markdown đặc tả **visual identity** của dự án cho coding agent. Nó kết hợp:

- **YAML frontmatter** — design token dạng máy-đọc-được (màu, typography, spacing, bo góc, component)
- **Markdown body** — prose giải thích **tại sao** chọn giá trị đó và **cách áp dụng**

> "The tokens are the normative values. The prose provides context for how to apply them."
>
> — DESIGN.md spec

Agent đọc file này có thể tự động tạo UI đúng với hệ thống thiết kế — màu, font, spacing, bo góc — mà không cần đọc code CSS.

---

## 2. Cấu trúc file

```yaml
---
version: "alpha"
name: "Tên hệ thống thiết kế"
description: "Mô tả ngắn"
colors:
  primary: "#1A1C1E"
  # ...
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
  # ...
rounded:
  sm: 4px
  md: 8px
  lg: 12px
spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
---

## Overview

Mô tả tổng quan về look & feel: cá tính thương hiệu, đối tượng, cảm xúc.

## Colors

Định nghĩa bảng màu: primary, secondary, tertiary, neutral, semantic (error, success, warning).

## Typography

Định nghĩa các bậc typography (9–15 level): headline, display, body, label, caption × size.

## Layout & Spacing

Chiến lược layout: grid, margin, safe area, dynamic padding.

## Elevation & Depth

Cách truyền tải chiều sâu: shadow, blur, spread. Với flat design: giải thích phương pháp thay thế.

## Shapes

Bo góc (border-radius) cho các loại element.

## Components

Style guide cho component atom: button, chip, list, tooltip, checkbox, radio, input field.

## Do's and Don'ts

Guardrail: quy tắc nên/không nên khi thiết kế.
```

---

## 3. Design Token — Chi tiết từng nhóm

### 3.1 Color

Nhận mọi định dạng CSS hợp lệ: hex `#RGB` / `#RRGGBB` / `#RRGGBBAA`, named color, `rgb()`, `hsl()`, `oklch()`. Khuyến nghị: `#RRGGBB`.

```yaml
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  tertiary: "#B8422E"
  neutral: "#F7F5F2"
  surface: "#FFFFFF"
  error: "#DC2626"
```

### 3.2 Typography

| Field | Type | Ví dụ |
|-------|------|-------|
| `fontFamily` | string | `"Public Sans"` |
| `fontSize` | Dimension | `48px` |
| `fontWeight` | number | `600` |
| `lineHeight` | Dimension / number | `1.1` (unitless = multiplier) |
| `letterSpacing` | Dimension | `-0.02em` |

```yaml
typography:
  h1:
    fontFamily: Public Sans
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-md:
    fontFamily: Public Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.1em
```

### 3.3 Spacing

Scale identifier → dimension hoặc number. Đơn vị hợp lệ: `px`, `em`, `rem`.

```yaml
spacing:
  base: 16px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  gutter: 24px
```

### 3.4 Rounded

```yaml
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

### 3.5 Components

Map component → property → value. Value có thể là literal hoặc token reference `{path.to.token}`.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: 12px
    typography: "{typography.label-lg}"
  button-primary-hover:
    backgroundColor: "{colors.primary-80}"
```

### 3.6 Token Reference

Cú pháp: `{group.token-name}` — trỏ đến giá trị đã định nghĩa. Dùng trong `components` để tránh lặp giá trị.

```yaml
# Đúng
backgroundColor: "{colors.primary}"
rounded: "{rounded.md}"

# Sai — không trỏ đến group
something: "{colors}"
```

---

## 4. CLI — `@google/design.md`

```bash
npx @google/design.md lint     # Validate cấu trúc, contrast ratio, broken reference
npx @google/design.md diff     # So sánh 2 phiên bản design system
npx @google/design.md export   # Xuất ra Tailwind config (v3/v4) hoặc W3C DTCG
npx @google/design.md spec     # In ra format specification (dùng cho agent prompt)
```

Cài đặt: `npm install @google/design.md` hoặc dùng qua `npx`.

---

## 5. Nguyên tắc từ PHILOSOPHY.md

### 5.1 Prose > Token

> "The quality of a generated design is determined less by the precision of its values than by how clearly the intent is described."

Token là context, không phải rendering instruction. Giá trị màu `#F7F5F2` không nói lên điều gì — nhưng prose "warmed xerox stock, never pure white" cho agent hiểu **tại sao** và **khi nào** dùng nó.

### 5.2 Specific Reference > Adjective List

> "A 1970s graduate lecture handout…" gợi ra cả thế giới: một màu mực, lề rộng, serif modest, không trang trí.

So sánh: "Modern, clean, trustworthy, premium" — không gợi ra gì cụ thể. **Adjectives describe a region. A specific reference describes a point.**

### 5.3 Negative Constraints

> "Naming the object names the constraints — the same way naming a dog tells the model that dogs don't meow."

Ví dụ: "This is a printed lecture handout" → agent tự biết không có glass morphism, không glow, không dark mode, không animation phức tạp.

Do's and Don'ts list nên ngắn gọn, chủ ý. Danh sách dài loằng ngoằng = dấu hiệu reference ban đầu quá mơ hồ.

### 5.4 Format mở rộng qua người dùng

Spec chỉ định nghĩa cấu trúc tối thiểu (name + vài category phổ quát). Mọi thứ khác là của bạn: motion, iconography, elevation, text casing, paragraph measure. Không cần đợi spec update.

---

## 6. Khi nào tạo DESIGN.md

| Tình huống | Hành động |
|-----------|----------|
| Dự án mới, có yếu tố UI | Tạo `DESIGN.md` ngay từ đầu — trước khi code component đầu tiên |
| Dự án có sẵn, chưa có design system | Đọc codebase UI hiện tại → trích xuất token → viết `DESIGN.md` |
| Dự án có sẵn, đã có design system (Figma, Sketch) | Export token → chuyển sang YAML → viết prose |
| Dự án không có UI (CLI, backend, library) | Không cần `DESIGN.md` |

---

## 7. Workflow tạo DESIGN.md

1. **Đọc PHILOSOPHY.md** — hiểu nguyên tắc prose > token
2. **Xác định reference cụ thể** — "Swiss International Style poster" tốt hơn "clean and minimal"
3. **Viết Overview** — 1–2 paragraph mô tả look & feel
4. **Định nghĩa Colors** — primary, secondary, tertiary, neutral, semantic
5. **Định nghĩa Typography** — 9–15 level từ display đến caption
6. **Định nghĩa Spacing + Rounded** — scale từ xs đến xl
7. **Định nghĩa Components** — button, input, chip, list…
8. **Viết Do's and Don'ts** — guardrail ngắn gọn
9. **Chạy `npx @google/design.md lint`** — validate
10. **Commit `DESIGN.md`** vào repo

---

## 8. Tích hợp với Superpowers

- **brainstorming:** Khi thiết kế UI mới, đọc `DESIGN.md` để lấy token trước khi code
- **TDD:** Test UI component có thể assert màu sắc, font, spacing khớp với token trong `DESIGN.md`
- **code-review:** Reviewer kiểm tra UI mới có dùng đúng token từ `DESIGN.md` không

---

## 9. Liên kết

- **Upstream:** [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- **CLI:** [`@google/design.md`](https://www.npmjs.com/package/@google/design.md)
- **Spec đầy đủ:** [`docs/spec.md`](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- **PHILOSOPHY.md:** [`PHILOSOPHY.md`](https://github.com/google-labs-code/design.md/blob/main/PHILOSOPHY.md)
- **Ví dụ:** [`examples/`](https://github.com/google-labs-code/design.md/tree/main/examples) — atmospheric-glass, paws-and-paths, totality-festival
