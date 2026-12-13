import {createClient} from '@libsql/client';
import {loadEnvFile} from 'node:process';
try {loadEnvFile('.env.local')} catch(e){if(e.code!=='ENOENT') throw e;}
const email=process.argv[2]?.trim().toLowerCase();
if(!email || !process.env.TURSO_DATABASE_URL) throw new Error('Usage: pnpm admin:grant email (requires database configuration)');
const db=createClient({url:process.env.TURSO_DATABASE_URL,authToken:process.env.TURSO_AUTH_TOKEN});
try {
 const result=await db.execute({sql:"UPDATE users SET role='admin' WHERE email=?",args:[email]});
 if(result.rowsAffected!==1) throw new Error('User must sign in with Google first');
 console.log('Admin role granted');
} finally {db.close();}
