import test from 'node:test';
import assert from 'node:assert/strict';
import {createClient} from '@libsql/client';
import {readFileSync} from 'node:fs';
test('initial schema is repeatable and draft products remain unpublished',async()=>{
 const db=createClient({url:':memory:'});
 try {
 const sql=readFileSync('drizzle/0000_initial.sql','utf8');
 await db.executeMultiple(sql);
 await db.executeMultiple(sql);
 await db.execute("INSERT INTO products(id,slug,title,price) VALUES('p','demo','Demo',1000)");
 const result=await db.execute("SELECT published FROM products WHERE id='p'");
 assert.equal(Number(result.rows[0].published),0);
 await assert.rejects(db.execute("INSERT INTO products(id,slug,title,price) VALUES('q','demo','Duplicate',1000)"));
 } finally {db.close();}
});
