export interface ContactEmailInput {
  name: string;
  replyTo: string;
  message: string;
  sentAt?: Date;
}

export interface RenderedContactEmail {
  subject: string;
  text: string;
  html: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatManilaTimestamp(date: Date): string {
  try {
    return (
      new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(date) + ' PHT'
    );
  } catch {
    return date.toISOString();
  }
}

export function buildContactEmail(input: ContactEmailInput): RenderedContactEmail {
  const sentAt = input.sentAt ?? new Date();
  const timestamp = formatManilaTimestamp(sentAt);
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.replyTo);
  const safeMessageHtml = escapeHtml(input.message).replace(/\r?\n/g, '<br />');
  const safeTimestamp = escapeHtml(timestamp);
  const replyHref = `mailto:${safeEmail}?subject=${encodeURIComponent(
    `Re: Portfolio inquiry from ${input.name}`,
  )}`;

  const subject = `Portfolio inquiry from ${input.name}`;

  const text = [
    'NEW PORTFOLIO INQUIRY',
    '',
    `Sender: ${input.name}`,
    `Email: ${input.replyTo}`,
    `Received: ${timestamp}`,
    '',
    'Message:',
    input.message,
    '',
    'Sent via https://vnsannn-portfolio.vercel.app',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF9F5;color:#1A1918;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#FAF9F5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:560px;background-color:#FFFFFF;border:1px solid #E5E2D9;border-top:3px solid #C15F3C;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="padding:24px 28px 18px 28px;border-bottom:1px solid #E5E2D9;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td style="vertical-align:middle;">
                      <span style="display:inline-block;background-color:#141413;color:#D97757;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:12px;font-weight:700;padding:5px 7px;border-radius:5px;line-height:1;">&gt;_</span>
                      <span style="display:inline-block;margin-left:8px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:14px;font-weight:700;color:#1A1918;vertical-align:middle;">vnsannn</span>
                    </td>
                    <td align="right" style="vertical-align:middle;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#5C5952;">
                      ${safeTimestamp}
                    </td>
                  </tr>
                </table>
                <div style="margin-top:16px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#C15F3C;">
                  New Portfolio Inquiry
                </div>
                <h1 style="margin:6px 0 0 0;font-size:21px;line-height:1.25;font-weight:700;color:#1A1918;">
                  Message from ${safeName}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:20px;border:1px solid #E5E2D9;border-radius:8px;background-color:#FAF9F5;">
                  <tr>
                    <td style="padding:10px 14px;width:84px;border-bottom:1px solid #E5E2D9;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#5C5952;">
                      Sender
                    </td>
                    <td style="padding:10px 14px;border-bottom:1px solid #E5E2D9;font-size:14px;font-weight:600;color:#1A1918;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 14px;width:84px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#5C5952;">
                      Email
                    </td>
                    <td style="padding:10px 14px;font-size:14px;color:#C15F3C;">
                      <a href="mailto:${safeEmail}" style="color:#C15F3C;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </td>
                  </tr>
                </table>

                <div style="margin-bottom:8px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#5C5952;">
                  Message
                </div>
                <div style="padding:16px 18px;border-radius:8px;border:1px solid #E5E2D9;background-color:#F4F2EA;font-size:15px;line-height:1.65;color:#1A1918;">
                  ${safeMessageHtml}
                </div>

                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:22px;">
                  <tr>
                    <td style="border-radius:6px;background-color:#C15F3C;">
                      <a href="${replyHref}" style="display:inline-block;padding:11px 20px;font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:6px;">
                        Reply to ${safeName}
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 28px;border-top:1px solid #E5E2D9;background-color:#FAF9F5;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#5C5952;">
                Sent via <a href="https://vnsannn-portfolio.vercel.app" style="color:#C15F3C;text-decoration:none;">vnsannn-portfolio.vercel.app</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}
