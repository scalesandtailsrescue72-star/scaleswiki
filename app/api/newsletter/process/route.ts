import { NextResponse } from "next/server";
import { newsletterDatabase, type Subscriber } from "@/app/lib/newsletter/database";
import { ballPython52Week } from "@/app/lib/newsletter/ball-python-52-week";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

function getRuntimeEnv() {
  try {
    return getCloudflareContext().env as unknown as Record<string, string | undefined>;
  } catch {
    return process.env;
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>\"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[character] || character));
}

function getDueWeek(subscribedAt: string) {
  const elapsedDays = Math.floor((Date.now() - new Date(subscribedAt).getTime()) / 86400000);
  return Math.min(52, Math.max(1, Math.floor(elapsedDays / 7) + 1));
}

export async function POST(request: Request) {
  const env = getRuntimeEnv();
  const secret = env.NEWSLETTER_CRON_SECRET;
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!secret || supplied !== secret) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const resendKey = env.RESEND_API_KEY;
  const from = env.NEWSLETTER_FROM_EMAIL;
  if (!resendKey || !from) return NextResponse.json({ error: "Newsletter automation is not configured." }, { status: 503 });

  const db = newsletterDatabase();
  const { results: subscribers } = await db.prepare(`
    SELECT id, email, first_name, unsubscribe_token, subscribed_at, last_sent_week
    FROM newsletter_subscribers WHERE status = 'active' AND track = 'ball-python'
  `).all<Subscriber>();

  let sent = 0;
  for (const subscriber of subscribers ?? []) {
    const dueWeek = getDueWeek(subscriber.subscribed_at);
    if ((subscriber.last_sent_week ?? 0) >= dueWeek) continue;
    const lesson = ballPython52Week[dueWeek - 1];
    if (!lesson) continue;

    const unsubscribeUrl = `https://scaleswiki.org/api/newsletter/unsubscribe?token=${subscriber.unsubscribe_token}`;
    const cta = lesson.cta ? `<p><a href="https://scaleswiki.org${lesson.cta.href}" style="display:inline-block;padding:12px 18px;border-radius:10px;background:#16a34a;color:#fff;text-decoration:none;font-weight:700">${escapeHtml(lesson.cta.label)}</a></p>` : "";
    const greeting = subscriber.first_name ? `Hi ${escapeHtml(subscriber.first_name)},` : "Hi there,";
    const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#18231d;max-width:680px;margin:auto"><p style="color:#15803d;font-weight:700;letter-spacing:.12em;text-transform:uppercase">ScalesWiki • Week ${lesson.week} of 52</p><h1>${escapeHtml(lesson.title)}</h1><p>${greeting}</p><p>${escapeHtml(lesson.body)}</p>${cta}<hr style="border:0;border-top:1px solid #ddd;margin:32px 0"><p style="font-size:12px;color:#667">You're receiving the free ScalesWiki 52-Week Ball Python learning series. <a href="${unsubscribeUrl}">Unsubscribe</a>.</p></div>`;

    const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json", "Idempotency-Key": `newsletter/${subscriber.id}/${lesson.week}` }, body: JSON.stringify({ from, to: [subscriber.email], subject: lesson.subject, html }) });
    if (!response.ok) { console.error("[Newsletter] send failed", subscriber.email, await response.text()); continue; }

    const now = new Date().toISOString();
    await db.prepare(`
      UPDATE newsletter_subscribers SET last_sent_week = ?, last_sent_at = ?, updated_at = ?
      WHERE id = ? AND COALESCE(last_sent_week, 0) < ?
    `).bind(lesson.week, now, now, subscriber.id, lesson.week).run();
    sent += 1;
  }

  return NextResponse.json({ ok: true, processed: subscribers?.length ?? 0, sent });
}
