import {createClient} from '@libsql/client';
import {readFileSync} from 'node:fs';
import {loadEnvFile} from 'node:process';
try {loadEnvFile('.env.local')} catch(e){if(e.code!=='ENOENT') throw e;}
const url=process.env.TURSO_DATABASE_URL;
if(!url) throw new Error('TURSO_DATABASE_URL required');
const db=createClient({url,authToken:process.env.TURSO_AUTH_TOKEN});
try {await db.executeMultiple(readFileSync('drizzle/0000_initial.sql','utf8'));console.log('Initial schema applied');} finally {db.close();}
