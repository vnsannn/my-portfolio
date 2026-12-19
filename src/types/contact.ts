import { z } from 'zod';

export const ContactPayloadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Enter your name (at least 2 characters).')
      .max(80, 'Name must be 80 characters or fewer.'),
    email: z
      .string()
      .trim()
      .email('Enter a valid email address.')
      .max(120, 'Email must be 120 characters or fewer.'),
    message: z
      .string()
      .trim()
      .min(10, 'Write a short message (at least 10 characters).')
      .max(2000, 'Message must be 2000 characters or fewer.'),
    website: z.string().max(200).optional(),
  })
  .strict();

export type ContactPayload = z.infer<typeof ContactPayloadSchema>;

export interface ContactDeliveryResult {
  provider: 'resend' | 'mock' | 'honeypot';
  messageId: string;
}

export interface ContactResponseDto {
  ok: true;
  mode: 'live' | 'mock' | 'accepted';
  message: string;
}

export interface ContactErrorDto {
  ok: false;
  error: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
