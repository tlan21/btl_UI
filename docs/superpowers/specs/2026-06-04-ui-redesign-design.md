# UI Redesign — Real Website Design

**Date:** 2026-06-04  
**Status:** Approved

## Goal

Replace the current developer-demo sidebar UI with a production-style web application. No documentation, no step lists, no API notes — only real user-facing screens.

## Decisions

- **Theme:** Light (white background, modern SaaS style)
- **Routing:** State-based (no React Router dependency), `page` state in App
- **Auth flow:** Login / Register / Forgot Password → after login redirect to Dashboard
- **Google OAuth:** Keep on Login page
- **Brand name:** AuthApp

## Pages

### 1. Auth Layout (shared wrapper for unauthenticated pages)
- Full-screen centered card, white background, subtle shadow
- Logo + brand name at top of card
- Footer: "© 2026 AuthApp"

### 2. Login Page (`/` when logged out)
- Heading: "Đăng nhập"
- Fields: Email/phone identifier, Password (toggle show/hide)
- Primary button: "Đăng nhập"
- Divider "hoặc"
- Google OAuth button
- Links: "Quên mật khẩu?" → ForgotPage, "Đăng ký" → RegisterPage
- On success: save tokens to AuthContext, navigate to Dashboard

### 3. Register Page
- Heading: "Tạo tài khoản"
- Fields: Email, Họ và tên, Mật khẩu, Device ID (hidden, auto UUID)
- Primary button: "Đăng ký"
- Link: "Đã có tài khoản? Đăng nhập"
- On success: save tokens, navigate to Dashboard

### 4. Forgot Password Page
- Heading: "Quên mật khẩu"
- Field: Email hoặc số điện thoại
- Primary button: "Gửi yêu cầu"
- Shows success/error inline
- Link: "← Quay lại đăng nhập"

### 5. Dashboard (authenticated)
- **Navbar:** Logo left, user avatar (initials) + name right, dropdown with Đăng xuất
- **Welcome section:** "Xin chào, [tên]!" with user ID badge
- **Info card:** Avatar circle (initials), email, full_name, user_id, uuid (truncated)
- **Edit form card:** Fields for email, full_name, address — "Lưu thay đổi" button
- **Logout:** calls `api.logout()`, clears AuthContext, redirects to Login

## Component structure

```
App.jsx              — page state, auth guard (logged-in → Dashboard, else → auth pages)
pages/
  AuthLayout.jsx     — centered card wrapper (NEW)
  LoginPage.jsx      — rewritten
  RegisterPage.jsx   — rewritten
  ForgotPasswordPage.jsx — rewritten
  DashboardPage.jsx  — NEW (replaces ProfilePage)
context/AuthContext.jsx — unchanged
api.js               — unchanged
```

## Files removed / replaced

- `Sidebar.jsx` — removed
- `ProfilePage.jsx` → replaced by `DashboardPage.jsx`
- `TokenPage.jsx`, `LogoutPage.jsx`, `GatewayPage.jsx`, `OAuthPage.jsx` — removed (OAuth integrated into LoginPage)
- `App.jsx` — rewritten
- `index.css` — replaced with light theme styles

## CSS approach

Replace dark theme CSS entirely with light theme:
- Background: `#f5f7fa`
- Card: `#ffffff`, `box-shadow: 0 1px 3px rgba(0,0,0,.1)`
- Primary color: `#4f46e5` (indigo)
- Text: `#111827` / `#6b7280` (muted)
- Input border: `#d1d5db`, focus: `#4f46e5`

## Error handling

- Inline error messages below form fields or as alert box
- Loading spinner on buttons
- Toast for profile update success
