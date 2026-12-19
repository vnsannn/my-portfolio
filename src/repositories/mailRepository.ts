import { buildContactEmail } from '../lib/emailTemplate';
import type { ContactDeliveryResult } from '../types/contact';

export interface OutgoingContactEmail {
  name: string;
  replyTo: string;
  message: string;
}

export interface MailRepository {
  send(email: OutgoingContactEmail): Promise<ContactDeliveryResult>;
}

interface ResendConfig {
  apiKey: string;
  fromEmail: string;
  toEmail: string;
}

function formatSenderDisplayName(rawName: string): string {
  const cleaned = rawName
    .replace(/[\r\n<>\\"(),;:@[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
  return cleaned || 'My Portfolio';
}

export class ResendMailRepository implements MailRepository {
  private readonly config: ResendConfig;

  constructor(config: ResendConfig) {
    this.config = config;
  }

  async send(email: OutgoingContactEmail): Promise<ContactDeliveryResult> {
    const rendered = buildContactEmail(email);
    const fromHeader = this.config.fromEmail.includes('<')
      ? this.config.fromEmail
      : `${formatSenderDisplayName(email.name)} <${this.config.fromEmail}>`;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromHeader,
        to: [this.config.toEmail],
        reply_to: email.replyTo,
        subject: rendered.subject,
        text: rendered.text,
        html: rendered.html,
      }),
    });

    if (!response.ok) {
      throw new Error(`Mail provider responded with status ${response.status}`);
    }

    const data = (await response.json()) as { id?: string };
    return {
      provider: 'resend',
      messageId: data.id ?? 'resend-sent',
    };
  }
}

export class MockMailRepository implements MailRepository {
  async send(email: OutgoingContactEmail): Promise<ContactDeliveryResult> {
    const messageId = `mock-${Date.now()}`;
    // Log structured metadata only (never log secrets or full message bodies).
    console.info('[contact:mock]', {
      messageId,
      senderLength: email.name.length,
      messageLength: email.message.length,
    });
    return {
      provider: 'mock',
      messageId,
    };
  }
}

export function createMailRepository(env: {
  resendApiKey?: string;
  fromEmail?: string;
  toEmail?: string;
}): MailRepository {
  const apiKey = env.resendApiKey?.trim();
  if (!apiKey) {
    return new MockMailRepository();
  }

  return new ResendMailRepository({
    apiKey,
    fromEmail: env.fromEmail?.trim() || 'onboarding@resend.dev',
    toEmail: env.toEmail?.trim() || 'viencalderon15@gmail.com',
  });
}
