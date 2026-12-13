import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_NEEDS = new Set([
  'Website',
  'App',
  'Brand or graphic design',
  'Photography',
  'Other',
]);

const EMAIL_PATTERN = /^[^\s@<>]{1,64}@[^\s@<>]{1,255}\.[^\s@<>]{2,}$/;

// In-memory sliding-window rate limiter for /api/contact (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ipKey: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const existing = rateBuckets.get(ipKey) ?? [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    rateBuckets.set(ipKey, recent);
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  rateBuckets.set(ipKey, recent);

  // Prevent unbounded growth of stale IP buckets
  if (rateBuckets.size > 2000) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        rateBuckets.delete(key);
      }
    }
  }

  return { limited: false, retryAfterSeconds: 0 };
}

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

const ROUTE_PATH_PATTERN = /^\/[a-z0-9\-\/]{0,100}$/i;
const analyticsRateBuckets = new Map<string, number[]>();
const pageviewCounts = new Map<string, number>();

function isAnalyticsRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const windowStart = now - 60_000;
  const recent = (analyticsRateBuckets.get(ipKey) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= 60) {
    analyticsRateBuckets.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  analyticsRateBuckets.set(ipKey, recent);
  if (analyticsRateBuckets.size > 2000) {
    for (const [key, timestamps] of analyticsRateBuckets.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        analyticsRateBuckets.delete(key);
      }
    }
  }
  return false;
}

function getAllowedOrigins(req: Request): Set<string> {
  const origins = new Set<string>([
    'https://junainahstudio.store',
    'https://www.junainahstudio.store',
  ]);
  const host = req.get('x-forwarded-host') || req.get('host');
  const proto = req.get('x-forwarded-proto') || req.protocol || 'https';
  if (host) {
    origins.add(`https://${host}`);
    origins.add(`http://${host}`);
    origins.add(`${proto}://${host}`);
  }
  const appUrl = process.env.APP_URL;
  if (appUrl && appUrl !== 'MY_APP_URL') {
    try {
      origins.add(new URL(appUrl).origin);
    } catch {
      // Ignore malformed APP_URL
    }
  }
  return origins;
}

async function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers across all responses (intentionally omitting X-Frame-Options for AI Studio preview iframe compatibility)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    const scriptSrc = isProduction
      ? "script-src 'self' https://www.googletagmanager.com"
      : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com";

    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        scriptSrc,
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob: https://www.google-analytics.com",
        "connect-src 'self' https://api.web3forms.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; ')
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    if (isProduction) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Block hidden dotfiles (.env, .git, etc.) and common admin/debug scanner probes before static/SPA fallbacks
  app.use((req: Request, res: Response, next: NextFunction) => {
    const segments = req.path.split('/').filter(Boolean);
    const hasHiddenSegment = segments.some((seg) => seg.startsWith('.') && seg !== '.well-known');
    const lowerPath = req.path.toLowerCase();
    const isBlockedProbe =
      lowerPath === '/admin' ||
      lowerPath.startsWith('/admin/') ||
      lowerPath.startsWith('/wp-admin') ||
      lowerPath.startsWith('/wp-login') ||
      lowerPath.startsWith('/phpmyadmin') ||
      lowerPath === '/debug' ||
      lowerPath.startsWith('/debug/');

    if (hasHiddenSegment || isBlockedProbe) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    next();
  });

  // Strict same-origin / APP_URL CORS check for /api/* (never wildcard '*')
  app.use('/api', (req: Request, res: Response, next: NextFunction) => {
    const origin = req.get('origin');
    const allowed = getAllowedOrigins(req);

    if (origin) {
      if (!allowed.has(origin)) {
        res.status(403).json({ error: 'Cross-origin request denied.' });
        return;
      }
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With');
    }

    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

    next();
  });

  app.use(express.json({ limit: '16kb' }));

  // Privacy-safe first-party SPA pageview beacon (no cookies, no IP or user-agent retention)
  app.post('/api/analytics/pageview', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isAnalyticsRateLimited(clientIp)) {
      res.status(429).end();
      return;
    }

    const body = req.body;
    const rawPath =
      body && typeof body === 'object' && !Array.isArray(body) && typeof body.path === 'string'
        ? body.path.trim()
        : '';

    if (!rawPath || !ROUTE_PATH_PATTERN.test(rawPath)) {
      res.status(400).end();
      return;
    }

    const normalized = rawPath.toLowerCase();
    pageviewCounts.set(normalized, (pageviewCounts.get(normalized) ?? 0) + 1);
    res.status(204).end();
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    // Require browser fetch header or validated Origin/Referer to stop automated token scraping
    const hasFetchHeader = req.get('x-requested-with') === 'fetch';
    const hasOrigin = Boolean(req.get('origin') || req.get('referer'));
    if (!hasFetchHeader && !hasOrigin) {
      res.status(403).json({ error: 'Invalid client request.' });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    // Honeypot spam trap: silently acknowledge without forwarding
    if (typeof body.companyRef === 'string' && body.companyRef.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rate = isRateLimited(clientIp);
    if (rate.limited) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 254);
    const need = sanitizeText(body.need, 60);
    const message = sanitizeText(body.message, 4000);

    if (!name) {
      res.status(400).json({ error: '! Please add your name so I know who is writing.' });
      return;
    }
    if (!email || !EMAIL_PATTERN.test(email)) {
      res.status(400).json({ error: '! Please add a valid email address so I can reply.' });
      return;
    }
    if (!ALLOWED_NEEDS.has(need)) {
      res.status(400).json({ error: '! Please choose what you need from the list.' });
      return;
    }
    if (message.length < 20) {
      res.status(400).json({ error: '! Please write at least 20 characters about your project.' });
      return;
    }

    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (!web3FormsKey) {
      res.status(503).json({
        error:
          'Contact form email delivery is not configured yet. Please email hello@junainahstudio.store directly.',
      });
      return;
    }

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const upstream = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `Junainah Studio Inquiry: ${need}`,
          message: `Need: ${need}\n\n${message}`,
        }),
      });
      clearTimeout(timeout);

      const upstreamData = (await upstream.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (upstream.ok && upstreamData?.success === true) {
        res.status(200).json({ ok: true });
        return;
      }

      // Web3Forms free tier blocks server-side IPs with HTTP 403 and requires client-side submission
      if (
        upstream.status === 403 ||
        (typeof upstreamData?.message === 'string' &&
          upstreamData.message.toLowerCase().includes('client side'))
      ) {
        res.status(200).json({
          ok: false,
          clientDeliveryRequired: true,
          formToken: web3FormsKey,
        });
        return;
      }

      res.status(502).json({
        error:
          'Could not deliver the message right now. Please email hello@junainahstudio.store directly.',
      });
      return;
    } catch {
      res.status(502).json({
        error:
          'Could not deliver the message right now. Please email hello@junainahstudio.store directly.',
      });
      return;
    }
  });

  // Block unknown /api/* probes from falling through to SPA HTML
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found.' });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'deny', index: 'index.html' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const publicDir = path.resolve(__dirname, 'public');
    app.use(express.static(publicDir, { dotfiles: 'deny', index: false }));

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  // Global non-debug error handler (never exposes stack traces)
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      res.status(400).json({ error: 'Malformed request.' });
      return;
    }
    res.status(500).json({ error: 'Something went wrong on our side.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Junainah Studio server listening on port ${PORT}`);
  });
}

createApp();
