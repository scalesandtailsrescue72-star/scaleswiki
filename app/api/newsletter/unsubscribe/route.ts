import { NextResponse } from "next/server";
import { newsletterDatabase } from "@/app/lib/newsletter/database";

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "An unsubscribe token is required." }, { status: 400 });
  }

  try {
    const now = new Date().toISOString();
    const result = await newsletterDatabase().prepare(`
      UPDATE newsletter_subscribers SET status = 'unsubscribed', unsubscribed_at = ?, updated_at = ?
      WHERE unsubscribe_token = ? AND status = 'active'
    `).bind(now, now, token.toLowerCase()).run();
    return NextResponse.json({ ok: true, unsubscribed: result.meta.changes > 0 });
  } catch {
    return NextResponse.json({ error: "We couldn't process your unsubscribe request." }, { status: 500 });
  }
}
