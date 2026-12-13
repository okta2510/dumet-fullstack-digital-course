import {createClient} from '@libsql/client';
import {readFileSync} from 'node:fs';
import {loadEnvFile} from 'node:process';
try {loadEnvFile('.env.local')} catch(e){if(e.code!=='ENOENT') throw e;}
const url=process.env.TURSO_DATABASE_URL;
if(!url) throw new Error('TURSO_DATABASE_URL required');
const db=createClient({url,authToken:process.env.TURSO_AUTH_TOKEN});
try {await db.execute('CREATE TABLE IF NOT EXISTS app_migrations (id TEXT PRIMARY KEY)');
for(const id of ['0000_initial','0001_auth']){
 const tx=await db.transaction('write');
 try {
 const seen=await tx.execute({sql:'SELECT id FROM app_migrations WHERE id=?',args:[id]});
 if(!seen.rows.length){
 for(const statement of readFileSync('drizzle/'+id+'.sql','utf8').split(';').map(x=>x.trim()).filter(Boolean)) await tx.execute(statement);
 await tx.execute({sql:'INSERT INTO app_migrations(id) VALUES(?)',args:[id]});
 }
 await tx.commit();
 }catch(e){await tx.rollback();throw e;}
}
console.log('Schema applied');} finally {db.close();}
