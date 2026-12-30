import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url), W=require('../daily-words.js');
const langs=['fr','en','es','de','it','ar','zh'];
test('daily words are unique, date-indexed and have verified source and QQOQCP in seven languages',()=>{const seen=new Set();for(const [date,w] of Object.entries(W.entries)){assert.match(date,/^\d{4}-\d{2}-\d{2}$/);assert(!seen.has(w.word));seen.add(w.word);assert(w.quote.toLocaleLowerCase('fr').includes(w.word));assert(w.author&&w.section&&w.work&&w.year);assert(w.sources.length>=2&&w.sources.every(s=>s.url.startsWith('https://')));for(const l of langs){const v=W.get(date,l);for(const f of ['grammar','definition','who','what','where','when','how','why','authorNote'])assert(v[f],date+': '+l+' '+f);if(l!=='fr')assert(v.quoteTranslation);assert.equal(v.quote,w.quote);}}assert.equal(W.get('1999-01-01'),null);});
test('the first two dates keep distinct and stable editorial choices',()=>{assert.equal(W.get('2026-12-30').word,'réminiscence');assert.equal(W.get('2026-12-31').word,'mélopée');});
