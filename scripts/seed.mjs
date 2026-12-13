import {createClient} from '@libsql/client';
import {loadEnvFile} from 'node:process';
try {loadEnvFile('.env.local')} catch(e){if(e.code!=='ENOENT') throw e;}
const url=process.env.TURSO_DATABASE_URL;
if(!url?.startsWith('file:')) throw new Error('Demo seed only supports local file databases');
const db=createClient({url});
try {await db.execute({sql:'INSERT INTO products(id,slug,title,price,published) VALUES(?,?,?,?,?) ON CONFLICT(id) DO NOTHING',args:['demo-course','demo-course','Demo Fullstack',0,0]});} finally {db.close();}
