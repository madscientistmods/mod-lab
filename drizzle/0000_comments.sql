CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY, topic TEXT NOT NULL, username TEXT NOT NULL, avatar TEXT NOT NULL, body TEXT NOT NULL, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', rate_key TEXT NOT NULL);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS posts_topic_status ON posts (topic,status,created_at);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS posts_rate ON posts (rate_key,created_at);
