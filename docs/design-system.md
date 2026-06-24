# Streakrat Design System

This document outlines the visual structure, layout values, and component styles for the Streakrat application.

## 1. Color Palette

The app supports both light and dark modes, mapped using Tailwind CSS and React Native styling tokens.

### Theme Colors

- **Primary (Rat Purple)**: `#7c3aed` (Violet 600) — Accent color for active streaks, highlights, buttons.
- **Secondary (Streak Orange)**: `#f97316` (Orange 500) — Hot states, high streak warnings.
- **Success (Green)**: `#10b981` (Emerald 500) — Check-ins completed.
- **Warning (Yellow)**: `#f59e0b` (Amber 500) — Streaks at risk of freezing.
- **Danger (Red)**: `#ef4444` (Red 500) — Lost streaks or cancellations.

### Background & Surface (Light Mode)

- **Background**: `#f8fafc` (Slate 50)
- **Surface**: `#ffffff` (White)
- **Border**: `#e2e8f0` (Slate 200)
- **Text Primary**: `#0f172a` (Slate 900)
- **Text Secondary**: `#64748b` (Slate 500)

### Background & Surface (Dark Mode)

- **Background**: `#0f172a` (Slate 900)
- **Surface**: `#1e293b` (Slate 800)
- **Border**: `#334155` (Slate 700)
- **Text Primary**: `#f8fafc` (Slate 50)
- **Text Secondary**: `#94a3b8` (Slate 400)

---

## 2. Typography

We use modern fonts for high readability. The standard choice is **Inter** or system defaults.

| Style Name   | Size | Weight   | Line Height | Description                     |
| :----------- | :--- | :------- | :---------- | :------------------------------ |
| **H1**       | 32px | Bold     | 38px        | Main title, onboarding pages    |
| **H2**       | 24px | Semibold | 30px        | Section headers                 |
| **Subtitle** | 18px | Medium   | 24px        | Secondary headers, streak names |
| **Body**     | 16px | Regular  | 22px        | General text content            |
| **Caption**  | 12px | Regular  | 16px        | Metadata, timestamps, helper    |
| **Button**   | 16px | Semibold | 20px        | Action buttons                  |

---

## 3. Spacing System

Streakrat follows an 8pt grid system.

| Name    | Value | Equivalent (Tailwind) | Use Case                         |
| :------ | :---- | :-------------------- | :------------------------------- |
| **xxs** | 4px   | `1` / `0.25rem`       | Tiny paddings, minor text offset |
| **xs**  | 8px   | `2` / `0.5rem`        | Padding between icon and label   |
| **sm**  | 12px  | `3` / `0.75rem`       | Element grouping margins         |
| **md**  | 16px  | `4` / `1rem`          | Standard screen padding, cards   |
| **lg**  | 24px  | `6` / `1.5rem`        | Large layout gaps, top margin    |
| **xl**  | 32px  | `8` / `2rem`          | Header gaps                      |
| **xxl** | 48px  | `12` / `3rem`         | Hero sections, illustration gaps |

---

## 4. Border Radius

- **Small (`rounded-sm`)**: 4px — Badge outlines, small checkboxes.
- **Medium (`rounded-md`)**: 8px — Custom buttons, inputs.
- **Large (`rounded-lg`)**: 12px — Core card wrappers.
- **Extra Large (`rounded-xl`)**: 16px — Dialog sheets, bottom sheets.
- **Full (`rounded-full`)**: 9999px — Circle badges, avatar frames, pill items.

---

## 5. Shadow & Depth

Elevation is used selectively to signify interactable layers:

- **Low Elevation**: `shadow-sm` / Elevation 1 (Card containers).
- **High Elevation**: `shadow-lg` / Elevation 4 (Floating action button, bottom sheets).
