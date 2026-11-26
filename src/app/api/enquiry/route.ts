import { NextResponse } from 'next/server';
import { readFields, validateEnquiry, validateFile } from '@/lib/validation';
import { site } from '@/content/site';

export const runtime = 'nodejs';

const MAX_BODY = 5 * 1024 * 1024;
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => entities[c]);
const fallback = `Email ${site.email} or call ${site.phone.display}.`;

export async function POST(req: Request) {
  // Only accept posts from this site
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return NextResponse.json({ message: 'Request not allowed.' }, { status: 403 });
    } catch {
      return NextResponse.json({ message: 'Request not allowed.' }, { status: 403 });
    }
  }

  // Refuse oversized bodies before parsing them
  const length = Number(req.headers.get('content-length') ?? 0);
  if (length > MAX_BODY) return NextResponse.json({ message: `The upload is too large. ${fallback}` }, { status: 413 });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ message: `Too many enquiries from this connection. Try again later, or ${fallback}` }, { status: 429 });

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ message: 'The form could not be read. Try again.' }, { status: 400 });
  }

  const honeypot = fd.get('website');
  if (typeof honeypot === 'string' && honeypot.length > 0) return NextResponse.json({ ok: true });

  const fields = readFields((k) => fd.get(k));
  const raw = fd.get('drawing');
  const file = raw instanceof File && raw.size > 0 ? raw : null;
  const errors = validateEnquiry(fields);
  const fileErr = validateFile(file);
  if (fileErr) errors.drawing = fileErr;
  if (Object.keys(errors).length) return NextResponse.json({ message: 'Check the highlighted fields.', errors }, { status: 422 });

  const rows: [string, string][] = [
    ['Name', fields.name], ['Company', fields.company], ['Email', fields.email], ['Phone', fields.phone],
    ['Part', fields.part], ['Grade', fields.grade], ['Annual volume', fields.volume], ['Target price', fields.targetPrice],
  ];
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v)}</td></tr>`)
    .join('')}</table><p><strong>Message</strong></p><p>${esc(fields.message).replace(/\n/g, '<br>')}</p>${file ? `<p>Drawing attached: ${esc(file.name)}</p>` : ''}`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[enquiry] RESEND_API_KEY not set. Development enquiry:', fields, file?.name ?? 'no file');
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error('[enquiry] RESEND_API_KEY is missing in production');
    return NextResponse.json({ message: `Our form is temporarily unavailable. ${fallback}` }, { status: 503 });
  }

  const attachments = file
    ? [{ filename: file.name.replace(/[^\w.\-]/g, '_'), content: Buffer.from(await file.arrayBuffer()).toString('base64') }]
    : undefined;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM || 'Minhas Metals Website <onboarding@resend.dev>',
      to: [process.env.ENQUIRY_TO || site.email],
      reply_to: fields.email,
      subject: `Website enquiry: ${fields.part || fields.grade || 'New RFQ'} from ${fields.name}`,
      html,
      attachments,
    }),
  });

  if (!res.ok) {
    console.error('[enquiry] Resend error', res.status, await res.text());
    return NextResponse.json({ message: `We could not send your enquiry. ${fallback}` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
