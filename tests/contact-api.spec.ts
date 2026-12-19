import { expect, test } from '@playwright/test';

test.describe('Contact API negative and positive checks', () => {
  test('returns 405 on GET /api/contact', async ({ request }) => {
    const res = await request.get('/api/contact');
    expect(res.status()).toBe(405);
    expect(res.headers()['allow']).toBe('POST');
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  test('returns 400 when unknown extra fields are sent (.strict() check)', async ({ request }) => {
    const res = await request.post('/api/contact', {
      headers: { 'x-forwarded-for': '198.51.100.10' },
      data: {
        name: 'Test User',
        email: 'test@example.com',
        message: 'Hello from a strict schema security test.',
        role: 'admin',
      },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  test('returns 400 on invalid email and short message', async ({ request }) => {
    const res = await request.post('/api/contact', {
      headers: { 'x-forwarded-for': '198.51.100.11' },
      data: {
        name: 'A',
        email: 'not-an-email',
        message: 'short',
      },
    });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.fieldErrors?.name).toBeTruthy();
    expect(body.fieldErrors?.email).toBeTruthy();
    expect(body.fieldErrors?.message).toBeTruthy();
  });

  test('returns 200 on valid submission using mock repository', async ({ request }) => {
    const res = await request.post('/api/contact', {
      headers: { 'x-forwarded-for': '198.51.100.12' },
      data: {
        name: 'Jordan Tester',
        email: 'jordan@example.com',
        message: 'Hi Vien, checking that your portfolio contact endpoint works.',
      },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.mode).toBe('mock');
  });

  test('silently accepts honeypot submissions with 200', async ({ request }) => {
    const res = await request.post('/api/contact', {
      headers: { 'x-forwarded-for': '198.51.100.13' },
      data: {
        name: 'Spam Bot',
        email: 'bot@example.com',
        message: 'Buy cheap links right now please click here.',
        website: 'https://spam.example',
      },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.mode).toBe('accepted');
  });

  test('returns 429 when exceeding rate limit window', async ({ request }) => {
    const ip = '198.51.100.99';
    const payload = {
      name: 'Rate Limit Check',
      email: 'rate@example.com',
      message: 'Testing sliding window protection on contact endpoint.',
    };

    for (let i = 0; i < 5; i++) {
      const okRes = await request.post('/api/contact', {
        headers: { 'x-forwarded-for': ip },
        data: payload,
      });
      expect(okRes.status()).toBe(200);
    }

    const blockedRes = await request.post('/api/contact', {
      headers: { 'x-forwarded-for': ip },
      data: payload,
    });
    expect(blockedRes.status()).toBe(429);
    expect(blockedRes.headers()['retry-after']).toBeTruthy();
  });
});
