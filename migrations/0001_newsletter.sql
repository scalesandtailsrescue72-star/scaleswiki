CREATE TABLE newsletter_subscribers (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL UNIQUE,
  first_name TEXT,
  track TEXT NOT NULL DEFAULT 'ball-python',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  unsubscribe_token TEXT NOT NULL UNIQUE,
  subscribed_at TEXT NOT NULL,
  unsubscribed_at TEXT,
  last_sent_week INTEGER,
  last_sent_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX newsletter_status_track ON newsletter_subscribers(status, track);
CREATE INDEX newsletter_join_date ON newsletter_subscribers(subscribed_at);
