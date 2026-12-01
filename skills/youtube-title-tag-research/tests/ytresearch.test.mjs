import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {parseDuration,Api,planUnits,runSearch,analyze,parseManual,checkTitle} from '../scripts/ytresearch.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),script=path.join(here,'../scripts/ytresearch.mjs');
test('parseDuration reads ISO 8601',()=>{assert.equal(parseDuration('PT1H2M3S'),3723);assert.equal(parseDuration('PT45S'),45);assert.equal(parseDuration('PT10M'),600);assert.equal(parseDuration(''),0)});
test('planUnits counts a search as 100 units',()=>{const p=planUnits({queries:3,perQuery:25,outliers:false});assert.equal(p.searches,3);assert.ok(p.units>=300&&p.units<310)});
function mock(){const calls=[];const f=async url=>{const u=new URL(url);const p=u.pathname.split('/').pop();calls.push(p);
  const ok=b=>({ok:true,status:200,json:async()=>b});
  if(p==='search')return ok({items:['v1','v2','v3'].map(id=>({id:{videoId:id}}))});
  if(p==='videos'){const ids=u.searchParams.get('id').split(',');const part=u.searchParams.get('part');
    const data={v1:{views:1000000,ch:'c1',t:'Options for Beginners: 3 Mistakes',tags:['options','beginners']},v2:{views:50000,ch:'c1',t:'How Options Work',tags:['options']},v3:{views:2000,ch:'c2',t:'Why Options Lose Value',tags:[]},u1:{views:100000},u2:{views:100000},u3:{views:100000}};
    return ok({items:ids.map(id=>({id,snippet:{title:data[id]?.t,channelId:data[id]?.ch,channelTitle:data[id]?.ch,publishedAt:'2026-01-01T00:00:00Z',tags:data[id]?.tags},contentDetails:{duration:'PT10M'},statistics:{viewCount:String(data[id]?.views)}}))})}
  if(p==='channels')return ok({items:[{id:'c1',statistics:{subscriberCount:'200000'},contentDetails:{relatedPlaylists:{uploads:'UU1'}}},{id:'c2',statistics:{hiddenSubscriberCount:true},contentDetails:{relatedPlaylists:{uploads:'UU2'}}}]});
  if(p==='playlistItems')return ok({items:['u1','u2','u3'].map(id=>({contentDetails:{videoId:id}}))});
  return {ok:false,status:404,json:async()=>({error:{message:'x'}})}};return {f,calls}}
test('runSearch computes outlier multiples and counts units',async()=>{const m=mock();const api=new Api('k',{fetchFn:m.f,maxUnits:600});const r=await runSearch(api,{queries:['options'],max:25,channelCap:5});
  assert.equal(r.videos.length,3);const v1=r.videos.find(v=>v.id==='v1');assert.equal(v1.outlierMultiple,10);assert.equal(v1.viewsPerSubscriber,5);
  assert.equal(r.videos.find(v=>v.id==='v3').channelSubscribers,null);assert.equal(api.used,100+1+1+(1+1)*2);assert.equal(r.unitsUsed,api.used)});
test('Api refuses to exceed the unit cap',async()=>{const m=mock();const api=new Api('k',{fetchFn:m.f,maxUnits:150});await api.get('search','search',{q:'a'});await assert.rejects(()=>api.get('search','search',{q:'b'}),/Unit cap/)});
test('parseManual understands K/M view suffixes and tag separators',()=>{const v=parseManual(fs.readFileSync(path.join(here,'fixtures/manual.csv'),'utf8'));assert.equal(v.length,4);assert.equal(v[0].views,1200000);assert.equal(v[1].views,845000);assert.deepEqual(v[0].tags,['options trading','calls and puts','options for beginners'])});
test('analyze reports repeated tags, words and number share',()=>{const a=analyze(parseManual(fs.readFileSync(path.join(here,'fixtures/manual.csv'),'utf8')));assert.equal(a.n,4);assert.equal(a.tags.top[0].tag,'options trading');assert.equal(a.tags.top[0].videos,3);assert.ok(a.topWords.some(w=>w.term==='options'));assert.equal(a.title.withNumber,'25%')});
test('checkTitle flags length, risky claims and near-duplicates',()=>{assert.equal(checkTitle('x'.repeat(101)).ok,false);assert.equal(checkTitle('Guaranteed profit from options').ok,false);
  assert.equal(checkTitle('Options Trading for Beginners: Calls and Puts Explained',{competitors:['Options Trading for Beginners: Calls and Puts Explained!']}).ok,false);
  const r=checkTitle('Options for Beginners: 3 Mistakes',{keyword:'options'});assert.equal(r.ok,true);assert.equal(r.issues.length,0)});
test('CLI search without a key makes no calls and exits 2',()=>{const env={...process.env};delete env.YT_API_KEY;const r=spawnSync('node',[script,'search','--query','options'],{env,encoding:'utf8'});assert.equal(r.status,2);assert.match(r.stdout,/YT_API_KEY is not set/)});
test('CLI manual command prints a markdown report',()=>{const r=spawnSync('node',[script,'manual','--input',path.join(here,'fixtures/manual.csv')],{encoding:'utf8'});assert.equal(r.status,0);assert.match(r.stdout,/# Title and tag research/);assert.match(r.stdout,/options trading \(3\)/)});
