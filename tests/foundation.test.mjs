import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('foundation scripts exist',()=>{const p=JSON.parse(readFileSync('package.json','utf8'));for(const s of ['dev','build','lint','typecheck','test']) assert.ok(p.scripts[s]);});
