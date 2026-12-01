#!/usr/bin/env node
// YouTube title and tag research. Read-only: it never posts, comments or uploads.
// Commands: search | analyze | manual | check-title | quota   (see SKILL.md)
// Official YouTube Data API v3 only (key from the YT_API_KEY environment variable). No scraping.
import fs from 'node:fs';
const API='https://www.googleapis.com/youtube/v3';
const UNITS={search:100,videos:1,channels:1,playlistItems:1};
const STOP=new Set('a an and are as at be by can do does for from how i if in into is it its just my of on or our so than that the their then there these they this to up was we what when which who why will with you your vs not no yes all any more most very about over under out new best top'.split(' '));
const args=process.argv.slice(2),cmd=args[0];
const opt=(n,d)=>{const i=args.indexOf(n);return i<0?d:(args[i+1]===undefined||args[i+1].startsWith('--')?true:args[i+1])};
const has=n=>args.includes(n);
const die=m=>{console.error('Error: '+m);process.exit(1)};
const median=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
const pct=(n,d)=>d?Math.round(100*n/d):0;
export function parseDuration(iso){const m=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso||'');return m?(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0):0}
// ---------- API client with unit accounting ----------
export class Api{
  constructor(key,{fetchFn=globalThis.fetch,maxUnits=600}={}){this.key=key;this.f=fetchFn;this.max=maxUnits;this.used=0;this.calls=[]}
  async get(kind,path,params){
    const cost=UNITS[kind];if(this.used+cost>this.max)throw new Error(`Unit cap ${this.max} reached (used ${this.used}). Raise --max-units or narrow the search.`);
    const u=new URL(API+'/'+path);for(const [k,v] of Object.entries(params))if(v!==undefined&&v!==''&&v!==false)u.searchParams.set(k,v);u.searchParams.set('key',this.key);
    const r=await this.f(u.toString());this.used+=cost;this.calls.push(kind);
    if(!r.ok){let m='';try{m=(await r.json()).error?.message||''}catch{}throw new Error(`YouTube API ${r.status} on ${path}: ${m}`)}
    return r.json()}
}
const chunk=(a,n)=>Array.from({length:Math.ceil(a.length/n)},(_,i)=>a.slice(i*n,i*n+n));
export function planUnits({queries,perQuery=25,outliers=true,channelCap=15}){const searches=queries*Math.ceil(perQuery/50);const videos=queries*Math.ceil(Math.min(perQuery,50)/50)+(outliers?2*channelCap:0);return {searches,units:searches*UNITS.search+videos+(outliers?channelCap+1:0)}}
export async function runSearch(api,{queries,max=25,order='viewCount',region,lang,after,outliers=true,channelCap=15,recentN=20}){
  const seen=new Map();
  for(const q of queries){
    const s=await api.get('search','search',{part:'snippet',type:'video',q,maxResults:Math.min(max,50),order,regionCode:region,relevanceLanguage:lang,publishedAfter:after});
    for(const it of s.items||[])if(it.id?.videoId&&!seen.has(it.id.videoId))seen.set(it.id.videoId,{id:it.id.videoId,queries:[q]});else if(seen.has(it.id?.videoId))seen.get(it.id.videoId).queries.push(q);
  }
  const videos=[];
  for(const ids of chunk([...seen.keys()],50)){
    const v=await api.get('videos','videos',{part:'snippet,contentDetails,statistics',id:ids.join(',')});
    for(const it of v.items||[])videos.push(toVideo(it,seen.get(it.id)?.queries||[]));
  }
  const channelIds=[...new Set(videos.map(v=>v.channelId))];
  const ch={};
  for(const ids of chunk(channelIds,50)){const c=await api.get('channels','channels',{part:'statistics,contentDetails',id:ids.join(',')});
    for(const it of c.items||[])ch[it.id]={subscribers:it.statistics?.hiddenSubscriberCount?null:+it.statistics?.subscriberCount||0,uploads:it.contentDetails?.relatedPlaylists?.uploads,medianViews:null}}
  if(outliers){
    // channels with the most videos in our result set first, capped
    const rank=Object.entries(videos.reduce((a,v)=>(a[v.channelId]=(a[v.channelId]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).slice(0,channelCap).map(x=>x[0]);
    for(const id of rank){const up=ch[id]?.uploads;if(!up)continue;
      const p=await api.get('playlistItems','playlistItems',{part:'contentDetails',playlistId:up,maxResults:recentN});
      const vids=(p.items||[]).map(i=>i.contentDetails?.videoId).filter(Boolean);if(!vids.length)continue;
      const r=await api.get('videos','videos',{part:'statistics',id:vids.join(',')});
      ch[id].medianViews=median((r.items||[]).map(i=>+i.statistics?.viewCount||0));ch[id].sample=vids.length}
  }
  for(const v of videos){const c=ch[v.channelId]||{};v.channelSubscribers=c.subscribers??null;v.channelMedianViews=c.medianViews??null;
    v.outlierMultiple=c.medianViews?+(v.views/c.medianViews).toFixed(2):null;v.viewsPerSubscriber=c.subscribers?+(v.views/c.subscribers).toFixed(2):null}
  return {fetchedAt:new Date().toISOString(),source:'youtube-data-api-v3',queries,unitsUsed:api.used,videos}
}
function toVideo(it,queries){const sn=it.snippet||{},st=it.statistics||{};const dur=parseDuration(it.contentDetails?.duration);
  return {id:it.id,url:'https://www.youtube.com/watch?v='+it.id,title:sn.title,channelId:sn.channelId,channel:sn.channelTitle,publishedAt:sn.publishedAt,durationSec:dur,format:dur<=180?'short-or-very-short':'long',views:+st.viewCount||0,likes:+st.likeCount||0,comments:+st.commentCount||0,tags:sn.tags||[],queries}}
// ---------- analysis ----------
const words=t=>(t.toLowerCase().match(/[a-z0-9$%']+/g)||[]);
export function analyze(videos){
  const n=videos.length;if(!n)return {n:0};
  const titles=videos.map(v=>v.title||'');const L=titles.map(t=>t.length);
  const feat=(re)=>titles.filter(t=>re.test(t)).length;
  const uni={},bi={};for(const t of titles){const w=words(t).filter(x=>!STOP.has(x)&&x.length>1);for(const x of new Set(w))uni[x]=(uni[x]||0)+1;const all=words(t);for(let i=0;i<all.length-1;i++){if(STOP.has(all[i])&&STOP.has(all[i+1]))continue;const b=all[i]+' '+all[i+1];bi[b]=(bi[b]||0)+1}}
  const top=(o,k,min=2)=>Object.entries(o).filter(([,c])=>c>=min).sort((a,b)=>b[1]-a[1]).slice(0,k).map(([w,c])=>({term:w,videos:c,share:pct(c,n)+'%'}));
  const tagCount={},withTags=videos.filter(v=>v.tags?.length);
  for(const v of withTags)for(const tg of new Set(v.tags.map(x=>x.toLowerCase().trim())))tagCount[tg]=(tagCount[tg]||0)+1;
  const dur=videos.filter(v=>v.durationSec>0).map(v=>v.durationSec);
  const buckets={'under 60s':0,'1-4 min':0,'4-10 min':0,'10-20 min':0,'over 20 min':0};for(const d of dur){if(d<60)buckets['under 60s']++;else if(d<240)buckets['1-4 min']++;else if(d<600)buckets['4-10 min']++;else if(d<1200)buckets['10-20 min']++;else buckets['over 20 min']++}
  const out=videos.filter(v=>v.outlierMultiple).sort((a,b)=>b.outlierMultiple-a.outlierMultiple);
  const outlierTitles=out.filter(v=>v.outlierMultiple>=3).map(v=>v.title);
  return {n,title:{medianLength:median(L),over60:pct(L.filter(x=>x>60).length,n)+'%',withNumber:pct(feat(/\d/),n)+'%',asQuestion:pct(feat(/\?/),n)+'%',withColonOrDash:pct(feat(/[:|–—-]\s/),n)+'%',withParentheses:pct(feat(/[(\[]/),n)+'%',startsWithHow:pct(feat(/^how\b/i),n)+'%',startsWithWhy:pct(feat(/^why\b/i),n)+'%',allCapsWordShare:pct(titles.filter(t=>(t.match(/\b[A-Z]{4,}\b/g)||[]).length>0).length,n)+'%'},
    topWords:top(uni,15),topPhrases:top(bi,12),
    tags:{videosWithTags:withTags.length,avgTagsPerVideo:withTags.length?+(withTags.reduce((a,v)=>a+v.tags.length,0)/withTags.length).toFixed(1):0,top:top(tagCount,25,2).map(t=>({tag:t.term,videos:t.videos}))},
    durations:buckets,
    outliers:out.slice(0,10).map(v=>({title:v.title,channel:v.channel,views:v.views,outlierMultiple:v.outlierMultiple,viewsPerSubscriber:v.viewsPerSubscriber,url:v.url})),outlierTitleCount:outlierTitles.length,
    topByViews:[...videos].sort((a,b)=>b.views-a.views).slice(0,10).map(v=>({title:v.title,channel:v.channel,views:v.views,url:v.url}))}}
export function parseManual(text){
  text=text.trim();if(text.startsWith('[')||text.startsWith('{')){const j=JSON.parse(text);return (Array.isArray(j)?j:j.videos||[]).map(norm)}
  const rows=text.split(/\r?\n/).filter(Boolean);const sep=rows[0].includes('\t')?'\t':',';const hdr=rows[0].toLowerCase().split(sep).map(s=>s.trim());
  const hasHdr=hdr.includes('title');const data=hasHdr?rows.slice(1):rows;const ix=k=>hdr.indexOf(k);
  return data.map(r=>{const c=r.split(sep).map(s=>s.trim().replace(/^"|"$/g,''));return norm(hasHdr?{title:c[ix('title')],views:c[ix('views')],channel:c[ix('channel')],tags:c[ix('tags')],url:c[ix('url')],durationSec:c[ix('durationsec')]}:{title:c[0],views:c[1],tags:c[2]})}).filter(v=>v.title)}
function norm(o){const num=x=>{if(x==null||x==='')return 0;const m=/^([\d.,]+)\s*([KMB])?/i.exec(String(x).replace(/ views?/i,''));if(!m)return +x||0;let v=parseFloat(m[1].replace(/,/g,''));const u=(m[2]||'').toUpperCase();return Math.round(v*(u==='K'?1e3:u==='M'?1e6:u==='B'?1e9:1))};
  return {id:o.id||null,url:o.url||null,title:o.title,channel:o.channel||null,views:num(o.views),durationSec:+o.durationSec||0,tags:Array.isArray(o.tags)?o.tags:String(o.tags||'').split(/[;|]/).map(s=>s.trim()).filter(Boolean),outlierMultiple:o.outlierMultiple??null,viewsPerSubscriber:o.viewsPerSubscriber??null}}
export function checkTitle(title,{keyword,avoid=[],competitors=[]}={}){
  const issues=[],notes=[];const len=title.length;
  if(len>100)issues.push(`Over YouTube's 100-character limit (${len}).`);else if(len>70)issues.push(`Likely truncated in search and suggested (${len} chars); aim for 60 or less.`);else if(len>60)notes.push(`${len} chars: close to truncation on some screens.`);
  const caps=title.match(/\b[A-Z]{4,}\b/g)||[];if(caps.length)notes.push(`ALL-CAPS words: ${caps.join(', ')} (fine for acronyms, otherwise reads as shouting).`);
  const lower=title.toLowerCase();for(const w of [...DEFAULT_AVOID,...avoid])if(lower.includes(w.toLowerCase()))issues.push(`Contains "${w}": risky claim language; check platform policy and accuracy.`);
  if(keyword&&!lower.includes(String(keyword).toLowerCase()))notes.push(`Primary keyword "${keyword}" is not in the title.`);else if(keyword&&lower.indexOf(String(keyword).toLowerCase())>35)notes.push('Keyword appears late; put it near the start if it reads naturally.');
  const tw=new Set(words(title));for(const c of competitors){const cw=new Set(words(c));const inter=[...tw].filter(x=>cw.has(x)).length,uni=new Set([...tw,...cw]).size;if(uni&&inter/uni>=.8)issues.push(`Near-duplicate of an existing title: "${c}".`)}
  return {title,length:len,issues,notes,ok:!issues.length}}
const DEFAULT_AVOID=['guaranteed','guarantee','risk-free','risk free','get rich','overnight','secret they','100% profit','never lose'];
// ---------- report ----------
export function toMarkdown(a,{queries=[],source='',fetchedAt='',unitsUsed=null}={}){
  if(!a.n)return 'No videos to analyse.\n';const T=a.title;const L=[];
  L.push('# Title and tag research','',`Videos analysed: ${a.n}${source?` | Source: ${source}`:''}${fetchedAt?` | Fetched: ${fetchedAt}`:''}${unitsUsed!=null?` | API units used: ${unitsUsed}`:''}`);if(queries.length)L.push(`Queries: ${queries.join('; ')}`);
  L.push('','Numbers below are counted from the videos listed; they describe what exists, not what will rank.','','## Title patterns',`- Median length: ${T.medianLength} characters; ${T.over60} are over 60.`,`- With a number: ${T.withNumber}. As a question: ${T.asQuestion}. Starts with How: ${T.startsWithHow}, Why: ${T.startsWithWhy}.`,`- With colon or dash: ${T.withColonOrDash}. With brackets: ${T.withParentheses}. With an ALL-CAPS word: ${T.allCapsWordShare}.`,'','## Most common words',a.topWords.map(w=>`- ${w.term} (${w.videos} videos, ${w.share})`).join('\n')||'- none repeated','','## Most common two-word phrases',a.topPhrases.map(w=>`- ${w.term} (${w.videos})`).join('\n')||'- none repeated','',`## Tags (${a.tags.videosWithTags} videos had public tags, ${a.tags.avgTagsPerVideo} per video on average)`,a.tags.top.map(t=>`- ${t.tag} (${t.videos})`).join('\n')||'- none repeated twice','','## Duration mix',Object.entries(a.durations).map(([k,v])=>`- ${k}: ${v}`).join('\n'),'','## Outliers (views vs the channel\'s recent median)',a.outliers.length?a.outliers.map(o=>`- ${o.outlierMultiple}x: "${o.title}" (${o.channel}, ${o.views.toLocaleString()} views) ${o.url}`).join('\n'):'- none computed (needs API mode with outlier check)','','## Top by views',a.topByViews.map(o=>`- "${o.title}" (${o.channel||'?'}, ${o.views.toLocaleString()} views) ${o.url||''}`).join('\n'));
  return L.join('\n')+'\n'}
// ---------- CLI ----------
async function main(){
  if(cmd==='quota'){const q=planUnits({queries:+opt('--queries',3),perQuery:+opt('--max',25),outliers:!has('--no-outliers'),channelCap:+opt('--channels',15)});console.log(JSON.stringify({...q,note:'Estimate. Default daily quota is 10,000 units per Google Cloud project (verify in Google\'s docs). search = 100 units, other reads = 1.'},null,1));return}
  if(cmd==='search'){
    const queries=args.filter((a,i)=>args[i-1]==='--query');if(!queries.length)die('give at least one --query "phrase"');
    const key=process.env.YT_API_KEY;const plan=planUnits({queries:queries.length,perQuery:+opt('--max',25),outliers:!has('--no-outliers'),channelCap:+opt('--channels',15)});
    if(has('--dry-run')||!key){console.log(JSON.stringify({plan,keyPresent:!!key,note:key?'dry run: no calls made':'YT_API_KEY is not set: no calls made. Set it as an environment variable, or use manual mode.'},null,1));if(!key&&!has('--dry-run'))process.exit(2);return}
    const maxUnits=+opt('--max-units',600);if(plan.units>maxUnits)die(`Planned ${plan.units} units exceeds --max-units ${maxUnits}. Narrow it or raise the cap.`);
    const api=new Api(key,{maxUnits});
    const res=await runSearch(api,{queries,max:+opt('--max',25),order:opt('--order','viewCount'),region:opt('--region'),lang:opt('--lang'),after:opt('--after'),outliers:!has('--no-outliers'),channelCap:+opt('--channels',15)});
    const out=opt('--out','research-results.json');fs.writeFileSync(out,JSON.stringify(res,null,1));console.log(`Saved ${res.videos.length} videos to ${out}; API units used: ${res.unitsUsed}`);return}
  if(cmd==='analyze'||cmd==='manual'){
    const f=opt('--input');if(!f||f===true)die('--input FILE required');const txt=fs.readFileSync(f,'utf8');
    let meta={},videos;if(cmd==='analyze'){const j=JSON.parse(txt);videos=j.videos;meta={queries:j.queries||[],source:j.source||'',fetchedAt:j.fetchedAt||'',unitsUsed:j.unitsUsed??null}}else{videos=parseManual(txt);meta={source:'manual paste (numbers as supplied by the user)'}}
    const a=analyze(videos);console.log(has('--json')?JSON.stringify(a,null,1):toMarkdown(a,meta));return}
  if(cmd==='check-title'){
    const title=args[1];if(!title||title.startsWith('--'))die('usage: check-title "Your title" [--keyword k] [--avoid "w1,w2"] [--competitors results.json]');
    let comps=[];const cf=opt('--competitors');if(cf&&cf!==true)comps=JSON.parse(fs.readFileSync(cf,'utf8')).videos.map(v=>v.title);
    const r=checkTitle(title,{keyword:opt('--keyword'),avoid:String(opt('--avoid','')===true?'':opt('--avoid','')).split(',').filter(Boolean),competitors:comps});console.log(JSON.stringify(r,null,1));process.exit(r.ok?0:3)}
  console.log('Usage:\n  search --query "q" [--query "q2"] [--max 25] [--order viewCount|relevance|date] [--region US] [--lang en] [--after 2026-01-01T00:00:00Z] [--channels 15] [--no-outliers] [--max-units 600] [--dry-run] [--out file.json]\n  analyze --input file.json [--json]\n  manual --input pasted.csv|.tsv|.json [--json]\n  check-title "Title" [--keyword k] [--avoid "a,b"] [--competitors file.json]\n  quota [--queries 3] [--max 25] [--channels 15] [--no-outliers]');
}
if(import.meta.url===`file://${process.argv[1]}`)main().catch(e=>die(e.message));
