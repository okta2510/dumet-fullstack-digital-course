import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
export const users = sqliteTable('users',{id:text('id').primaryKey(),email:text('email').notNull().unique(),role:text('role',{enum:['admin','student']}).notNull().default('student')});
export const products = sqliteTable('products',{id:text('id').primaryKey(),slug:text('slug').notNull().unique(),title:text('title').notNull(),price:integer('price').notNull(),published:integer('published',{mode:'boolean'}).notNull().default(false)});
