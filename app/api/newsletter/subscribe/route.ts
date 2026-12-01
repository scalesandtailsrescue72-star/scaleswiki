import { NextResponse } from "next/server";
import { newsletterDatabase } from "@/app/lib/newsletter/database";

function normalizeEmail(value: unknown) { return typeof value === "string" ? value.trim().toLowerCase() : ""; }

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = normalizeEmail(body?.email);
    const firstName = typeof body?.firstName === "string" ? body.firstName.trim().slice(0, 80) : null;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    const now = new Date().toISOString();
    const result = await newsletterDatabase().prepare(`
      INSERT INTO newsletter_subscribers
        (id, email, first_name, unsubscribe_token, subscribed_at, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        first_name = excluded.first_name, track = 'ball-python', status = 'active',
        unsubscribed_at = NULL, updated_at = excluded.updated_at
      WHERE newsletter_subscribers.status = 'unsubscribed'
    `).bind(crypto.randomUUID(), email, firstName || null, crypto.randomUUID(), now, now, now).run();
    return NextResponse.json({ ok: true, alreadySubscribed: result.meta.changes === 0 });
  } catch (error) {
    console.error("[Newsletter] unexpected error", error);
    return NextResponse.json({ error: "We couldn't process your signup." }, { status: 500 });
  }
}
