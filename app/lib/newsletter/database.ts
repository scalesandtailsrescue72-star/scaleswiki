import { getCloudflareContext } from "@opennextjs/cloudflare";

interface Statement {
  bind(...values: (string | number | null)[]): Statement;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
}

interface NewsletterDatabase {
  prepare(sql: string): Statement;
}

export interface Subscriber {
  id: string;
  email: string;
  first_name: string | null;
  track: string;
  status: string;
  unsubscribe_token: string;
  subscribed_at: string;
  last_sent_week: number | null;
  last_sent_at: string | null;
}

export function newsletterDatabase() {
  return (getCloudflareContext().env as CloudflareEnv & { NEWSLETTER_DB: NewsletterDatabase }).NEWSLETTER_DB;
}
