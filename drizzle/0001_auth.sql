ALTER TABLE users ADD COLUMN name TEXT;
ALTER TABLE users ADD COLUMN image TEXT;
ALTER TABLE users ADD COLUMN emailVerified INTEGER;
CREATE TABLE accounts (userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,type TEXT NOT NULL,provider TEXT NOT NULL,providerAccountId TEXT NOT NULL,refresh_token TEXT,access_token TEXT,expires_at INTEGER,token_type TEXT,scope TEXT,id_token TEXT,session_state TEXT,UNIQUE(provider,providerAccountId));
CREATE TABLE sessions (sessionToken TEXT PRIMARY KEY NOT NULL,userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
