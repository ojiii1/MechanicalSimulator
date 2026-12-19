// Vercel Routing Middleware — Proteksi password sisi server (gratis, tanpa dependency)

const COOKIE_NAME = 'pv_auth';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 hari
const encoder = new TextEncoder();

async function deriveToken(password) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode('pv-rooftop-simulator:v1'));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('');
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function getCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return '';
}

function renderHtml(body, status) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function loginPage(errorMessage = '') {
  const errorHtml = errorMessage
    ? `<p class="error" role="alert">${errorMessage}</p>`
    : '';
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Akses Terbatas — PV Rooftop Mechanical Simulator</title>
  <style>
    :root { --red: #c51f2b; --red-dark: #a71924; --ink: #171717; --muted: #5e5e5e; --line: #d8d8d8; --bg: #f4f4f4; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 20px;
      background: var(--bg);
      color: var(--ink);
      font: 15px/1.5 Inter, "Segoe UI", Arial, sans-serif;
    }
    .card {
      width: 100%;
      max-width: 400px;
      background: #fff;
      border: 1px solid var(--line);
      border-top: 4px solid var(--red);
      border-radius: 12px;
      padding: 28px 24px 24px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.06);
    }
    .kicker {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.4px;
      color: var(--red);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    h1 {
      margin: 0 0 6px;
      font-size: 22px;
      line-height: 1.25;
      letter-spacing: -0.4px;
    }
    p.desc {
      margin: 0 0 20px;
      font-size: 13.5px;
      color: var(--muted);
    }
    label {
      display: block;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 6px;
    }
    input[type="password"] {
      width: 100%;
      padding: 11px 12px;
      border: 1px solid #c6cbd0;
      border-radius: 8px;
      font: inherit;
      font-size: 15px;
      color: var(--ink);
      background: #fff;
      outline: none;
    }
    input[type="password"]:focus {
      border-color: var(--red);
      box-shadow: 0 0 0 3px rgba(197, 31, 43, 0.14);
    }
    button {
      width: 100%;
      margin-top: 14px;
      padding: 11px 14px;
      border: 0;
      border-radius: 8px;
      background: var(--red);
      color: #fff;
      font: inherit;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
    }
    button:hover { background: var(--red-dark); }
    .error {
      margin: 0 0 14px;
      padding: 9px 11px;
      border-radius: 7px;
      background: #fff0f1;
      border: 1px solid #f0c2c6;
      color: var(--red-dark);
      font-size: 13px;
      font-weight: 600;
    }
    .note {
      margin: 16px 0 0;
      font-size: 11.5px;
      color: var(--muted);
      text-align: center;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="kicker">Akses Terbatas</div>
    <h1>PV Rooftop Mechanical Simulator</h1>
    <p class="desc">Masukkan password untuk membuka aplikasi simulator.</p>
    ${errorHtml}
    <form method="POST" action="/__auth">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus placeholder="Masukkan password" />
      <button type="submit">Masuk</button>
    </form>
    <p class="note">Sesi login berlaku selama 7 hari di browser ini.</p>
  </main>
</body>
</html>`;
}

function unconfiguredPage() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Konfigurasi Password Belum Diatur</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 20px; background: #f4f4f4; color: #171717; font: 15px/1.55 Inter, "Segoe UI", Arial, sans-serif; }
    .card { max-width: 460px; background: #fff; border: 1px solid #d8d8d8; border-top: 4px solid #c51f2b; border-radius: 12px; padding: 24px; }
    h1 { margin: 0 0 8px; font-size: 20px; }
    code { background: #f1f2f3; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Password belum diatur</h1>
    <p>Untuk mengaktifkan proteksi, buka <strong>Vercel Project Settings → Environment Variables</strong>, lalu tambahkan:</p>
    <p>Key: <code>SITE_PASSWORD</code><br />Value: <em>password pilihan Anda</em></p>
    <p>Setelah itu, lakukan <strong>Redeploy</strong> pada deployment terbaru.</p>
  </main>
</body>
</html>`;
}

export default async function proxy(request) {
  const sitePassword = process.env.SITE_PASSWORD;
  if (!sitePassword) {
    return renderHtml(unconfiguredPage(), 503);
  }

  const url = new URL(request.url);
  const expectedToken = await deriveToken(sitePassword);

  if (url.pathname === '/__logout') {
    return new Response(null, {
      status: 303,
      headers: {
        Location: '/',
        'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`,
        'Cache-Control': 'no-store',
      },
    });
  }

  if (url.pathname === '/__auth' && request.method === 'POST') {
    let submitted = '';
    try {
      const formData = await request.formData();
      submitted = String(formData.get('password') || '');
    } catch {
      return renderHtml(loginPage('Permintaan tidak valid. Silakan coba lagi.'), 400);
    }

    const submittedToken = await deriveToken(submitted);
    if (safeEqual(submittedToken, expectedToken)) {
      return new Response(null, {
        status: 303,
        headers: {
          Location: '/',
          'Set-Cookie': `${COOKIE_NAME}=${expectedToken}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${MAX_AGE_SECONDS}`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return renderHtml(loginPage('Password salah. Silakan coba lagi.'), 401);
  }

  const cookieToken = getCookie(request, COOKIE_NAME);
  if (safeEqual(cookieToken, expectedToken)) {
    return;
  }

  return renderHtml(loginPage(), 401);
}
