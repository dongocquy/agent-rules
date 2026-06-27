# SSO Integration Guide — `subdomain.dtgsoft.vn`

> **Mục tiêu**: Hướng dẫn kỹ thuật để tích hợp endpoint `/auth/callback` trên `https://subdomain.dtgsoft.vn` có thể nhận và xử lý token từ hệ thống SSO của `account.dtgsoft.vn`.

---

## 1. Tổng quan kiến trúc

Hệ thống SSO của `dtgsoft.vn` sử dụng **AWS Cognito** làm Identity Provider (IdP) và `account.dtgsoft.vn` là **Authorization Server trung tâm**. Luồng hoạt động:

```mermaid
sequenceDiagram
    participant U as User Browser
    participant App as subdomain.dtgsoft.vn
    participant SSO as account.dtgsoft.vn/auth/login
    participant Cognito as AWS Cognito

    U->>App: Truy cập trang cần xác thực
    App->>U: Redirect → account.dtgsoft.vn/auth/login?callback=https://subdomain.dtgsoft.vn/auth/callback
    U->>SSO: Đăng nhập (email/password hoặc Social Auth)
    SSO->>Cognito: signIn()
    Cognito-->>SSO: id_token + access_token
    SSO->>U: Redirect → https://subdomain.dtgsoft.vn/auth/callback#id_token=...&access_token=...
    U->>App: Browser load /auth/callback với tokens trong URL fragment
    App->>App: Parse fragment, verify token, tạo session
    App->>U: Authenticated ✅ — redirect về trang gốc
```

> [!IMPORTANT]
> Token được truyền qua **URL Fragment** (`#`), **không phải** query string (`?`). Fragment không được gửi lên server trong HTTP request, giúp bảo mật hơn — chỉ JavaScript phía client mới đọc được.

---

## 2. Bước 1 — Khởi tạo luồng SSO từ phía `subdomain.dtgsoft.vn`

Khi người dùng cần đăng nhập, redirect họ về trang login với `callback` parameter:

```typescript
// utils/auth.ts (subdomain.dtgsoft.vn)

const SSO_LOGIN_URL = 'https://account.dtgsoft.vn/auth/login';
const CALLBACK_URL = 'https://subdomain.dtgsoft.vn/auth/callback';

export function redirectToSSO(returnPath?: string) {
  // Lưu lại path người dùng đang muốn truy cập để redirect sau khi login
  if (returnPath) {
    sessionStorage.setItem('sso_return_path', returnPath);
  }

  const loginUrl = `${SSO_LOGIN_URL}?callback=${encodeURIComponent(CALLBACK_URL)}`;
  window.location.href = loginUrl;
}
```

**Ví dụ sử dụng trong middleware Next.js:**

```typescript
// middleware.ts (subdomain.dtgsoft.vn)
import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('agents_session')?.value;
  const isAuthRoute = req.nextUrl.pathname.startsWith('/auth');

  if (!token && !isAuthRoute) {
    const callbackUrl = encodeURIComponent('https://subdomain.dtgsoft.vn/auth/callback');
    return NextResponse.redirect(
      `https://account.dtgsoft.vn/auth/login?callback=${callbackUrl}`
    );
  }

  return NextResponse.next();
}
```

---

## 3. Bước 2 — Implement `/auth/callback` trên `subdomain.dtgsoft.vn`

Đây là endpoint nhận token sau khi SSO redirect về. Cần xử lý các bước:

1. **Parse URL fragment** để lấy `id_token` và `access_token`
2. **Verify JWT** với AWS Cognito public keys
3. **Tạo session** cho ứng dụng
4. **Redirect** về trang người dùng muốn truy cập ban đầu

### 3.1 Cấu hình AWS Cognito (Identity Provider)

```typescript
// config/cognito.ts (subdomain.dtgsoft.vn)
export const COGNITO_CONFIG = {
  region: 'ap-southeast-1',
  userPoolId: 'ap-southeast-1_e5IyUnDEg',
  userPoolClientId: '7b3k7iask8mecs120rc80ap3kd',
  // URL để lấy public keys (JWKS) dùng verify JWT
  jwksUrl: 'https://cognito-idp.ap-southeast-1.amazonaws.com/ap-southeast-1_e5IyUnDEg/.well-known/jwks.json',
  // Issuer URL trong JWT payload
  issuer: 'https://cognito-idp.ap-southeast-1.amazonaws.com/ap-southeast-1_e5IyUnDEg',
};
```

### 3.2 Trang `/auth/callback` — Client Component

```typescript
// app/auth/callback/page.tsx (subdomain.dtgsoft.vn)
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { parseTokensFromFragment, verifyAndDecodeToken, createSession } from '@/lib/sso';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState<'processing' | 'error'>('processing');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function handleCallback() {
      try {
        // 1. Parse tokens từ URL fragment
        const { idToken, accessToken } = parseTokensFromFragment();

        if (!idToken || !accessToken) {
          throw new Error('Không tìm thấy token trong URL. Vui lòng thử đăng nhập lại.');
        }

        // 2. Verify và decode JWT token
        const userInfo = await verifyAndDecodeToken(idToken);

        // 3. Tạo session cho ứng dụng (gọi API route để set HTTP-only cookie)
        await createSession({ idToken, accessToken, userInfo });

        // 4. Redirect về trang ban đầu
        const returnPath = sessionStorage.getItem('sso_return_path') || '/';
        sessionStorage.removeItem('sso_return_path');
        router.replace(returnPath);

      } catch (err: any) {
        setStatus('error');
        setErrorMessage(err.message || 'Xác thực thất bại');
      }
    }

    handleCallback();
  }, [router]);

  if (status === 'error') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-500">Đăng nhập thất bại</h1>
          <p className="mt-2 text-gray-600">{errorMessage}</p>
          <button
            onClick={() => window.location.href = 'https://account.dtgsoft.vn/auth/login?callback=' + encodeURIComponent('https://subdomain.dtgsoft.vn/auth/callback')}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600">Đang xác thực...</p>
      </div>
    </div>
  );
}
```

### 3.3 SSO Utilities Library

```typescript
// lib/sso.ts (subdomain.dtgsoft.vn)
import { COGNITO_CONFIG } from '@/config/cognito';

// ─── Parse tokens từ URL fragment ──────────────────────────────────────────

export interface SSOTokens {
  idToken: string | null;
  accessToken: string | null;
}

export function parseTokensFromFragment(): SSOTokens {
  // URL fragment: #id_token=xxx&access_token=yyy
  const hash = window.location.hash.slice(1); // bỏ dấu '#'
  const params = new URLSearchParams(hash);

  return {
    idToken: params.get('id_token'),
    accessToken: params.get('access_token'),
  };
}

// ─── Verify JWT với Cognito JWKS ───────────────────────────────────────────

export interface CognitoUserInfo {
  sub: string;          // User ID
  email: string;
  name?: string;
  picture?: string;
  'cognito:username': string;
  email_verified: boolean;
}

export async function verifyAndDecodeToken(idToken: string): Promise<CognitoUserInfo> {
  // Gọi API route để verify token phía server (tránh lộ logic verify client-side)
  const res = await fetch('/api/auth/verify-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Token không hợp lệ');
  }

  return res.json();
}

// ─── Tạo session ───────────────────────────────────────────────────────────

export interface SessionPayload {
  idToken: string;
  accessToken: string;
  userInfo: CognitoUserInfo;
}

export async function createSession(payload: SessionPayload): Promise<void> {
  const res = await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'include', // quan trọng để nhận cookie
  });

  if (!res.ok) {
    throw new Error('Không thể tạo phiên đăng nhập');
  }
}
```

### 3.4 API Route — Verify Token (Server-side)

```typescript
// app/api/auth/verify-token/route.ts (subdomain.dtgsoft.vn)
import { NextRequest, NextResponse } from 'next/server';
import { CognitoJwtVerifier } from 'aws-jwt-verify';
import { COGNITO_CONFIG } from '@/config/cognito';

// Tạo verifier một lần (singleton)
const verifier = CognitoJwtVerifier.create({
  userPoolId: COGNITO_CONFIG.userPoolId,
  tokenUse: 'id',
  clientId: COGNITO_CONFIG.userPoolClientId,
});

export async function POST(req: NextRequest) {
  try {
    const { idToken } = await req.json();

    if (!idToken) {
      return NextResponse.json({ message: 'Thiếu idToken' }, { status: 400 });
    }

    // Verify và decode JWT — library tự động kiểm tra signature, expiry, issuer
    const payload = await verifier.verify(idToken);

    return NextResponse.json(payload);
  } catch (err: any) {
    return NextResponse.json(
      { message: 'Token không hợp lệ hoặc đã hết hạn' },
      { status: 401 }
    );
  }
}
```

> [!TIP]
> Cài package: `npm install aws-jwt-verify`  
> Library này của AWS, tự động fetch và cache JWKS keys từ Cognito endpoint.

### 3.5 API Route — Tạo Session Cookie

```typescript
// app/api/auth/session/route.ts (subdomain.dtgsoft.vn)
import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';

const SESSION_SECRET = new TextEncoder().encode(process.env.SESSION_SECRET!);
const SESSION_COOKIE_NAME = 'agents_session';

export async function POST(req: NextRequest) {
  try {
    const { idToken, accessToken, userInfo } = await req.json();

    // Tạo session JWT riêng của subdomain.dtgsoft.vn
    const sessionToken = await new SignJWT({
      sub: userInfo.sub,
      email: userInfo.email,
      name: userInfo.name,
      picture: userInfo.picture,
      // Lưu Cognito tokens để dùng sau (gọi API có auth)
      cognito_id_token: idToken,
      cognito_access_token: accessToken,
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('8h')
      .sign(SESSION_SECRET);

    const response = NextResponse.json({ success: true });

    // Set HTTP-only cookie — an toàn nhất
    response.cookies.set(SESSION_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      secure: true,           // chỉ HTTPS
      sameSite: 'lax',
      maxAge: 60 * 60 * 8,   // 8 giờ
      path: '/',
    });

    return response;
  } catch (err) {
    return NextResponse.json({ message: 'Lỗi tạo session' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(SESSION_COOKIE_NAME);
  return response;
}
```

> [!TIP]
> Cài package: `npm install jose`  
> `SESSION_SECRET` phải là chuỗi random dài ≥ 32 ký tự, lưu trong `.env.local` / Vercel Environment Variables.

---

## 4. Biến môi trường cần cấu hình

Thêm vào `.env.local` của `subdomain.dtgsoft.vn`:

```bash
# SSO Configuration
NEXT_PUBLIC_SSO_LOGIN_URL=https://account.dtgsoft.vn/auth/login
NEXT_PUBLIC_SSO_CALLBACK_URL=https://subdomain.dtgsoft.vn/auth/callback

# AWS Cognito (dùng để verify token phía server)
COGNITO_USER_POOL_ID=ap-southeast-1_e5IyUnDEg
COGNITO_CLIENT_ID=7b3k7iask8mecs120rc80ap3kd
COGNITO_REGION=ap-southeast-1

# Session
SESSION_SECRET=<random-string-32-chars-minimum>
```

---

## 5. Cấu trúc file cần tạo

```
subdomain.dtgsoft.vn/
├── app/
│   └── auth/
│       └── callback/
│           └── page.tsx          ← [NEW] Trang xử lý SSO callback
├── app/api/auth/
│   ├── verify-token/
│   │   └── route.ts              ← [NEW] Verify JWT token phía server
│   └── session/
│       └── route.ts              ← [NEW] Tạo/xóa session cookie
├── config/
│   └── cognito.ts                ← [NEW] Cognito config constants
└── lib/
    └── sso.ts                    ← [NEW] SSO utility functions
```

---

## 6. Bảo mật

| Vấn đề | Giải pháp đã áp dụng |
|--------|----------------------|
| Token lộ qua server logs | Dùng URL fragment `#` thay vì query string `?` |
| XSS đọc token | Verify server-side, lưu session vào HTTP-only cookie ngay sau khi parse |
| Token giả mạo | Verify JWT signature với Cognito JWKS (public key) |
| CSRF | Cookie `sameSite: 'lax'` + chỉ chấp nhận callback từ domain `dtgsoft.vn` |
| Session hijack | Cookie `Secure: true` + `HttpOnly: true` |
| Open Redirect | `account.dtgsoft.vn` validate `callback` URL — chỉ cho phép `*.dtgsoft.vn` |

---

## 7. Kiểm tra luồng

### Thử thủ công

1. Mở trình duyệt, vào: `https://account.dtgsoft.vn/auth/login?callback=https://subdomain.dtgsoft.vn/auth/callback`
2. Đăng nhập bằng tài khoản hợp lệ
3. Browser sẽ redirect về: `https://subdomain.dtgsoft.vn/auth/callback#id_token=...&access_token=...`
4. Trang callback xử lý và redirect về `/`

### Kiểm tra token

Mở DevTools → Console tại trang callback, gõ:
```javascript
const hash = window.location.hash.slice(1);
const params = new URLSearchParams(hash);
console.log('id_token:', params.get('id_token')?.slice(0, 50) + '...');
console.log('access_token:', params.get('access_token')?.slice(0, 50) + '...');
```

### Decode JWT (chỉ để debug)
```javascript
const token = params.get('id_token');
const payload = JSON.parse(atob(token.split('.')[1]));
console.log(payload); // { sub, email, exp, iss, ... }
```

---

## 8. Logout / Sign Out

Để logout khỏi toàn bộ hệ thống SSO:

```typescript
// Logout khỏi subdomain.dtgsoft.vn và redirect về account.dtgsoft.vn để clear Cognito session
export async function logout() {
  // 1. Xóa session cookie local
  await fetch('/api/auth/session', { method: 'DELETE' });

  // 2. Redirect về SSO logout (Cognito hosted UI logout endpoint)
  const cognitoDomain = 'dtg-account-system-5iyundeg.auth.ap-southeast-1.amazoncognito.com';
  const clientId = '7b3k7iask8mecs120rc80ap3kd';
  const logoutRedirect = encodeURIComponent('https://subdomain.dtgsoft.vn');

  window.location.href = `https://${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${logoutRedirect}`;
}
```

