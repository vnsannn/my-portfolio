import type { APIRoute } from 'astro';
import { checkRateLimit } from '../../lib/rateLimit';
import { createMailRepository } from '../../repositories/mailRepository';
import { submitContactMessage } from '../../services/contactService';
import { ContactPayloadSchema, type ContactErrorDto } from '../../types/contact';

export const prerender = false;

function jsonResponse(body: unknown, status: number, extraHeaders?: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getClientKey(request: Request, fallbackAddress?: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const firstIp = forwarded.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }
  return fallbackAddress || 'local';
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const clientKey = getClientKey(request, clientAddress);
  const rate = checkRateLimit(clientKey, 5, 60_000);

  if (!rate.allowed) {
    const errorDto: ContactErrorDto = {
      ok: false,
      error: 'Too many requests. Please wait before trying again.',
    };
    return jsonResponse(errorDto, 429, {
      'Retry-After': String(rate.retryAfterSeconds),
    });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    const errorDto: ContactErrorDto = {
      ok: false,
      error: 'Invalid JSON request body.',
    };
    return jsonResponse(errorDto, 400);
  }

  const parsed = ContactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const errorDto: ContactErrorDto = {
      ok: false,
      error:
        flattened.formErrors[0] ?? 'Please fix the highlighted fields and try again.',
      fieldErrors: flattened.fieldErrors,
    };
    return jsonResponse(errorDto, 400);
  }

  const runtimeEnv = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;

  const mailRepo = createMailRepository({
    resendApiKey: runtimeEnv?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY,
    fromEmail: runtimeEnv?.CONTACT_FROM_EMAIL ?? import.meta.env.CONTACT_FROM_EMAIL,
    toEmail: runtimeEnv?.CONTACT_TO_EMAIL ?? import.meta.env.CONTACT_TO_EMAIL,
  });

  try {
    const result = await submitContactMessage(parsed.data, mailRepo);
    return jsonResponse(result, 200);
  } catch {
    const errorDto: ContactErrorDto = {
      ok: false,
      error: 'Unable to send your message right now. Please email me directly.',
    };
    return jsonResponse(errorDto, 502);
  }
};

export const ALL: APIRoute = async () => {
  const errorDto: ContactErrorDto = {
    ok: false,
    error: 'Method not allowed. Use POST.',
  };
  return jsonResponse(errorDto, 405, {
    Allow: 'POST',
  });
};
