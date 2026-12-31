import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const app=read('app.js'), generator=read('scripts/daily-culture.mjs');
const section=(s,start,end)=>{
  const a=s.indexOf(start),b=s.indexOf(end,a);
  assert.ok(a>=0&&b>a,`Missing real implementation: ${start}`);
  return s.slice(a,b);
};
const policy=runInNewContext(section(generator,'const VERIFIED_BURNS_TEXT=','function validMedia')+';withVerifiedSongText');
const fixtureSong=policy({title:'Auld Lang Syne',who:'Robert Burns'});
const edition={song:fixtureSong};
const archived=new URL('../data/editions/2026-12-31.json',import.meta.url);
const makeRenderer=lang=>runInNewContext(section(app,'const SONG_TEXT_COPY=','function cultureTranslationNote')+';songLyricsHtml',{
  state:{lang},
  esc:x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),
  t:x=>x,
  link:(url,label)=>`<a href="${url}">${label}</a>`
});
test('historical Scots text, original French translation and exact public-domain edition',()=>{
  const {lyrics}=edition.song;
  assert.equal(edition.song.title,'Auld Lang Syne');
  assert.equal(lyrics.status,'public-domain');
  assert.equal(lyrics.verification,'editorial');
  assert.equal(lyrics.language,'sco');
  assert.equal(lyrics.editionYear,1843);
  assert.equal(lyrics.sourceUrl,'https://en.wikisource.org/wiki/The_Book_of_Scottish_Song/Auld_Lang_Syne_2');
  assert.equal(lyrics.rightsUrl,'https://en.wikisource.org/wiki/File:The_Book_of_Scottish_Song.djvu?page=5');
  assert.equal(lyrics.original.split('\n\n').length,6);
  assert.equal(lyrics.translations.fr.split('\n\n').length,6);
  assert.equal(lyrics.original.split('\n').filter(Boolean).length,24);
  assert.equal(lyrics.translations.fr.split('\n').filter(Boolean).length,24);
  assert.equal(JSON.stringify(policy(edition.song).lyrics),JSON.stringify(lyrics));
});
test('culture entry point renders the verified text with seven translated labels and no audio',()=>{
  assert.ok(app.includes("kind==='song'?songLyricsHtml(a):''"));
  for(const lang of ['fr','en','es','de','it','ar','zh']){
    const html=makeRenderer(lang)(edition.song);
    assert.ok(html.includes('lang="sco"'),lang);
    assert.ok(html.includes('lang="fr"'),lang);
    assert.ok(html.includes(edition.song.lyrics.sourceUrl),lang);
    assert.ok(html.includes('1843'),lang);
    assert.ok(html.includes('<br>'),lang);
    assert.doesNotMatch(html,/<audio|<video|youtube|apple.music|itunes/i);
  }
  assert.doesNotMatch(generator,/officialListen\(|itunes\.apple\.com/);
  assert.equal(edition.song.listen,undefined);
});
test('non-authorized or tampered lyric data is discarded by policy and ignored by UI',()=>{
  const unauthorized={title:'Protected test song',who:'Test artist',lyrics:edition.song.lyrics,listen:{url:'https://example.test/recording'}};
  const sanitized=policy(unauthorized);
  assert.equal(sanitized.lyrics,undefined);
  assert.equal(sanitized.listen,undefined);
  const marker='UNAUTHORIZED_TEST_TEXT_ONLY';
  for(const song of [
    {...unauthorized,lyrics:{...unauthorized.lyrics,original:marker}},
    {...edition.song,lyrics:{...edition.song.lyrics,status:'protected',original:marker}},
    {...edition.song,lyrics:{...edition.song.lyrics,verification:'ai',original:marker}},
    {...edition.song,lyrics:{...edition.song.lyrics,rightsUrl:'https://example.test/unknown',original:marker}},
    {...edition.song,lyrics:{...edition.song.lyrics,editionYear:2026,original:marker}}
  ]){
    const html=makeRenderer('fr')(song);
    assert.doesNotMatch(html,/UNAUTHORIZED_TEST_TEXT_ONLY| lang="sco"|<audio|<video/);
  }
});

test('archived December 31 edition agrees with the verified registry if retained', {skip:!existsSync(archived)},()=>{
  const old=JSON.parse(readFileSync(archived,'utf8'));
  assert.equal(old.song.title,'Auld Lang Syne');
  assert.equal(JSON.stringify(old.song.lyrics),JSON.stringify(fixtureSong.lyrics));
  assert.equal(old.song.listen,undefined);
});
