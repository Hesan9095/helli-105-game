CREATE TABLE accounts(uid TEXT PRIMARY KEY NOT NULL, handle TEXT NOT NULL UNIQUE, salt TEXT, verifier TEXT, guest INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE sessions(digest TEXT PRIMARY KEY NOT NULL, uid TEXT NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX expiry ON sessions(expires);
--> statement-breakpoint
CREATE TABLE throttle(bucket TEXT PRIMARY KEY NOT NULL, tries INTEGER NOT NULL, until_ms INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX scores ON players(best DESC);
