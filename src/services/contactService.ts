import type { MailRepository } from '../repositories/mailRepository';
import type { ContactPayload, ContactResponseDto } from '../types/contact';

function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export async function submitContactMessage(
  payload: ContactPayload,
  repository: MailRepository,
): Promise<ContactResponseDto> {
  // Silently accept honeypot submissions to avoid tipping off automated bots.
  if (payload.website && payload.website.trim().length > 0) {
    return {
      ok: true,
      mode: 'accepted',
      message: 'Thanks, your message has been received.',
    };
  }

  const sanitizedName = stripControlChars(payload.name);
  const sanitizedEmail = stripControlChars(payload.email);
  const sanitizedMessage = stripControlChars(payload.message);

  const delivery = await repository.send({
    name: sanitizedName,
    replyTo: sanitizedEmail,
    message: sanitizedMessage,
  });

  if (delivery.provider === 'mock') {
    return {
      ok: true,
      mode: 'mock',
      message: `Thanks, ${sanitizedName}. Local mock mode accepted your message (add RESEND_API_KEY in .env for live delivery).`,
    };
  }

  return {
    ok: true,
    mode: 'live',
    message: `Thanks, ${sanitizedName}. Your message was sent successfully.`,
  };
}
