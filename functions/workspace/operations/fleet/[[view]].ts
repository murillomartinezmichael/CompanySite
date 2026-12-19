import {readJson} from '../../../../services/shared/safe-json';
import { authorizeOwner, denied, privateResponse, type OwnerEnvironment } from '../../../_lib/owner-access';
import { palettes } from '../../../../tailwind.config.mjs';

const base = '/workspace/operations/fleet';
const titles = { mission: 'Mission Control', progress: 'Fleet Progress', cockpit: 'Cockpit', automations: 'Automations', tools: 'Tools & reference' } as const;
type View = keyof typeof titles;
type Project = {
  name: string; department?: string; held: boolean; hold?: string; owner?: string;
  next?: string; preparation?: string; release?: string; verified?: string; scope?: string;
  implementationPercent?: number; releasePercent?: number;
};
type Job = { id: string; owner: string; seat: string; claim_project: string; state: string; updated_at: string };
type Automation = {lastScheduledRun?:string;nextRun?:string|null;lastRun?:{at:string;outcome:string}|null;id:string;name:string;scheduler:string;status:string;schedule:string;controlReason:string};
type Reference = {projects:{name:string;purpose:string;stack:string;department:string;url:string}[];tools:{id:string;title:string;cmd:string;desc:string;category:string}[]};
type Snapshot = { priorities?:{sourceDate:string;stale:boolean;items:{rank:string;title:string}[]}; reference?:Reference; changes?:{project:string;observed:string;revision:string}[]; services?:{availability:string;items:{project:string;status:string;checkedAt:string|null}[]}; automations?:{availability:string;items:Automation[]}; generated: string; sourceDate?: string; projects: Project[]; jobs: Job[]; jobAvailability?: string };
type Env = OwnerEnvironment & { HOURLY_SCHEDULER?: {fetch(request:Request):Promise<Response>}; FLEET_SNAPSHOT?: KVNamespace; OPERATIONS_REFRESH_SUBMIT?: string; OPERATIONS_REFRESH_REQUEST_ID?: string; OPERATIONS_REFRESH?: {fetch(request:Request):Promise<Response>} };
const esc = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const recorded = (v: unknown) => esc(v || 'Not recorded');
const measured = (value?: number) => typeof value==='number' && Number.isFinite(value) && value>=0 && value<=100 ? value+'%' : 'Not measured';
function dateLabel(raw?: string) {
  const time = Date.parse(raw || '');
  return Number.isFinite(time) ? new Date(time).toISOString().slice(0,16).replace('T',' ')+' UTC' : 'Date unknown';
}
function age(raw: string) {
  const hours = Math.floor((Date.now()-Date.parse(raw))/3600000);
  if (!Number.isFinite(hours) || hours < 0) return 'Age unknown';
  return hours < 1 ? 'Less than 1 hour old' : hours < 48 ? hours+'h old' : Math.floor(hours/24)+'d old';
}
export function evidenceSummary(projects: Project[], now=Date.now()) {
  const result = {total:projects.length, held:0, stale:0, unknown:0, current:0};
  for (const p of projects) {
    if (p.held) result.held++;
    const observed=Date.parse(p.verified || '');
    if (!Number.isFinite(observed) || observed>now) result.unknown++;
    else if (now-observed>7*86400000) result.stale++;
    else result.current++;
  }
  return result;
}
function prioritiesView(s: Snapshot) {
  if(!s.priorities) return '';
  return '<details><summary>Recorded priority ladder</summary><p class="muted">Source: MONEY_LADDER.md &middot; '+esc(s.priorities.sourceDate || 'Date unknown')+(s.priorities.stale?' &middot; Review overdue':'')+'. Recorded order only; current holds and project evidence still apply.</p><ol>'+s.priorities.items.map(p=>'<li>'+esc(p.title)+'</li>').join('')+'</ol></details>';
}
function overview(s: Snapshot) {
  const n=evidenceSummary(s.projects);
  return '<section aria-label="Fleet attention"><h2>Needs attention</h2><div class="metrics">'+
    [[n.total,'Registered projects'],[n.held,'Held or restricted'],[n.stale,'Evidence over 7 days old'],[n.unknown,'Evidence date unknown']].map(([count,label])=>
      '<div><strong>'+count+'</strong><span>'+label+'</span></div>').join('')+
    '</div><p class="muted">Evidence age is a review cue, not a failure verdict. A fresh snapshot does not renew project verification.</p>'+
    '<p><a href="'+base+'/progress?attention=stale">Review older evidence</a> &middot; <a href="'+base+'/progress?attention=unknown">Review undated evidence</a> · <a href="'+base+'/progress?attention=held">Review holds</a></p></section>';
}
function activityView(s: Snapshot) {
  if(!s.changes && !s.services) return '';
  return '<section aria-label="Recent changes"><h2>Recent changes</h2><p class="muted">Local Git observations from the past seven days. Commits are activity, not verified releases.</p><ul>'+((s.changes || []).map(c=>
    '<li><a href="'+base+'/progress?project='+encodeURIComponent(c.project)+'">'+esc(c.project)+'</a> &middot; <code>'+esc(c.revision)+'</code> &middot; '+dateLabel(c.observed)+'</li>').join('') || '<li>No recent changes recorded in the visible repositories.</li>')+'</ul></section>'+
    '<section aria-label="Service observations"><h2>Service observations</h2><p>'+esc(s.services?.availability || 'No saved observations')+'</p><p class="muted">A declared service is not proof that it is running. HTTP observations do not verify product workflows.</p><ul>'+((s.services?.items || []).map(service=>
      '<li><strong>'+esc(service.project)+'</strong> &middot; '+esc(service.status)+(service.checkedAt?' &middot; '+dateLabel(service.checkedAt)+' &middot; '+age(service.checkedAt):'')+'</li>').join('') || '<li>No service records available.</li>')+'</ul></section>';
}
function distributions(projects: Project[]) {
  return '<section aria-label="Portfolio distributions"><h2>Preparation and release</h2><div class="distributions">'+
    (['preparation','release'] as const).map(field=>{
      const counts=new Map<string,number>();
      for(const p of projects){const label=p[field] || 'Not recorded';counts.set(label,(counts.get(label)||0)+1);}
      return '<div><h3>'+(field==='preparation'?'Implementation preparation':'Release acceptance')+'</h3><ul>'+[...counts].sort((a,b)=>b[1]-a[1]).map(([label,count])=>'<li><strong>'+count+'</strong> '+esc(label)+'</li>').join('')+'</ul></div>';
    }).join('')+'</div><p class="muted">Counts describe recorded states, not a completion percentage.</p></section>';
}
function rows(projects: Project[], progress: boolean) {
  return projects.map(p => '<article><div class="row"><h3>'+esc(p.name)+'</h3><small>'+esc(p.department || 'Unclassified')+'</small></div>'+
    '<p><b>Owner</b> '+recorded(p.owner)+'</p><p><b>Next</b> '+recorded(p.next)+'</p>'+
    (p.held ? '<p class="hold"><b>Hold</b> '+recorded(p.hold)+'</p>' : '')+
    (progress ? '<dl><dt>Implementation preparation</dt><dd>'+recorded(p.preparation)+' · '+measured(p.implementationPercent)+'</dd><dt>Release acceptance</dt><dd>'+recorded(p.release)+' · '+measured(p.releasePercent)+'</dd></dl>'+
    '<details><summary>Verification evidence</summary><p>'+recorded(p.scope)+'</p><small>'+dateLabel(p.verified)+'</small></details>'
    : '<a href="'+base+'/progress?project='+encodeURIComponent(p.name)+'">Review project evidence</a>')+'</article>').join('') || '<p>No matching project records.</p>';
}
function projectsView(s: Snapshot, url: URL, progress: boolean) {
  const q = url.searchParams.get('q') || '';
  const all = progress || url.searchParams.get('scope') === 'all';
  const exact = progress ? url.searchParams.get('project') : null;
  const attention=url.searchParams.get('attention');
  const filtered = s.projects.filter(p => (attention!=='held' || p.held) && (attention!=='unknown' || !Number.isFinite(Date.parse(p.verified || ''))) && (attention!=='stale' || (Number.isFinite(Date.parse(p.verified || '')) && Date.now()-Date.parse(p.verified!)>7*86400000)) && (!exact || p.name===exact) && (all || ['client-services','platform'].includes(p.department || '')) &&
    [p.name,p.owner,p.next].some(v => String(v || '').toLowerCase().includes(q.toLowerCase())));
  const attentionLabel=attention==='held'?'Held projects':attention==='stale'?'Older evidence':attention==='unknown'?'Undated evidence':'';
  const form = (attentionLabel?'<p>'+attentionLabel+' &middot; <a href="'+base+'/progress">Show all projects</a></p>':'')+'<form>'+
    (attentionLabel?'<input type="hidden" name="attention" value="'+esc(attention)+'">':'')+'<label>Project or owner <input name="q" value="'+esc(q)+'" type="search"></label>'+
    (progress ? '' : '<label>Scope <select name="scope"><option value="focus">Client services and environment</option><option value="all" '+(all?'selected':'')+'>All registered projects</option></select></label>')+
    '<button>Filter</button></form>';
  const active = filtered.filter(p=>!p.held), held = filtered.filter(p=>p.held);
  const list = progress ? rows(filtered,true) : '<h2>Next actions</h2>'+rows(active,false)+
    '<details><summary>Held or restricted ('+held.length+')</summary>'+rows(held,false)+'</details>';
  return (progress?distributions(filtered):'')+form+'<p class="muted">'+filtered.length+' of '+s.projects.length+' registered projects'+
    (progress?'':' · '+active.length+' without a recorded hold · '+held.length+' held or restricted')+'</p>'+list;
}
function jobsView(s: Snapshot) {
  const jobs = [...s.jobs].sort((a,b)=>String(b.updated_at).localeCompare(String(a.updated_at)));
  return '<details><summary>Saved AI and automation jobs ('+jobs.length+')</summary><p>Saved states describe the last recorded update. Current process health requires a separate check.</p>'+
    '<small>Queue observation: '+recorded(s.jobAvailability)+'</small>'+jobs.map(j =>
      '<article><h3>'+esc(j.id)+'</h3><p>'+recorded(j.claim_project)+' · '+recorded(j.seat)+' · '+recorded(j.owner)+'</p><p>'+recorded(j.state)+' · '+age(j.updated_at)+' · '+dateLabel(j.updated_at)+'</p></article>').join('')+'</details>';
}
function referenceView(s: Snapshot,url: URL) {
  if(!s.reference) return '<p>Reference inventory has not been published.</p>';
  const q=(url.searchParams.get('q') || '').toLowerCase();
  const projects=s.reference.projects.filter(p=>[p.name,p.purpose,p.stack].some(v=>String(v).toLowerCase().includes(q)));
  const tools=s.reference.tools.filter(p=>[p.title,p.desc,p.category].some(v=>String(v).toLowerCase().includes(q)));
  return '<p>Existing project entrypoints and the curated operator command catalog.</p><form><label>Find a project or tool<input type="search" name="q" value="'+esc(q)+'"></label><button>Filter</button></form><h2>Projects and launch links</h2>'+projects.map(p=>
    '<article><h3>'+esc(p.name)+'</h3><p>'+esc(p.purpose)+'</p><p class="muted">'+esc(p.stack)+'</p>'+(p.url && /^https?:\/\//.test(p.url)?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Open '+esc(p.name)+'</a>':'<p>No published launch URL recorded.</p>')+'</article>').join('')+
    '<h2>Operator tools</h2><p>Run these in your local fleet checkout. Listed commands are not execution approval; their existing gates still apply.</p>'+tools.map(tool=>
      '<details><summary>'+esc(tool.title)+'</summary><p>'+esc(tool.desc)+'</p><p><code>'+esc(tool.cmd)+'</code></p><small>'+esc(tool.category)+'</small></details>').join('');
}
function refreshForm(requestId:string) { return '<form method="post" action="'+base+'/refresh?run='+requestId+'"><button>Run now</button><span>Run the private snapshot job on Windows</span></form>'; }
function automationsView(s: Snapshot, requestId: string, scheduleConnected: boolean) {
  if(!s.automations) return '<p>Schedule inventory has not been published. Existing jobs continue in their owning schedulers.</p>';
  const cadence=(rule:string)=>rule==='FREQ=HOURLY;INTERVAL=1'?'Every hour':rule==='FREQ=DAILY'?'Every day':rule==='FREQ=WEEKLY'?'Every week':rule||'Not recorded';
  return '<p>Saved schedules do not prove execution health. Available controls depend on the connected runner.</p><p class="muted">'+esc(s.automations.availability)+'</p>'+s.automations.items.map(a=>
    '<article><div class="row"><h3>'+esc(a.name)+'</h3><span>'+esc(a.status)+'</span></div><p>'+esc(a.scheduler)+' &middot; '+esc(cadence(a.schedule))+'</p>'+
    '<dl><dt>Last scheduler run</dt><dd>'+(a.lastScheduledRun ? dateLabel(a.lastScheduledRun) : 'Not observed')+'</dd><dt>Last recorded result</dt><dd>'+(a.lastRun ? esc(a.lastRun.outcome)+' &middot; '+dateLabel(a.lastRun.at) : 'Not observed')+'</dd><dt>Next run</dt><dd>'+(a.nextRun ? dateLabel(a.nextRun) : 'Not observed')+'</dd></dl><p>'+(a.id==='refresh-private-m3mm-operations' ? (requestId ? 'Manual runs return a receipt you can reload. ' : '')+(scheduleConnected?'Check the existing receipt before retrying a manual run.':'To pause or resume the hourly refresh, open this job in Codex Scheduled. Check the existing receipt before retrying a manual run.') : esc(a.controlReason))+'</p><div class="row">'+(requestId && a.id==='refresh-private-m3mm-operations'?refreshForm(requestId):'<button disabled>Run now</button>')+(scheduleConnected && a.id==='refresh-private-m3mm-operations'?'<a href="'+base+'/hourly-schedule">Manage hourly refresh schedule</a>':'<button disabled>Pause</button><button disabled>Resume</button>')+'<button disabled>Retry</button>'+'</div></article>').join('');
}
const palette = palettes.dark;
const css = '.metrics,.distributions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px;margin:20px 0}.metrics>div{border-top:2px solid '+palettes.dark.clay.DEFAULT+';padding:12px 0}.metrics strong{display:block;font-size:2rem}.metrics span{display:block}.distributions li{overflow-wrap:anywhere;margin:8px 0}'+'@font-face{font-family:Inter;src:url(/fonts/inter-latin.woff2)}@font-face{font-family:Space;src:url(/fonts/space-grotesk-latin.woff2)}'+
  '*{box-sizing:border-box}body{margin:0;background:'+palette.ink.DEFAULT+';color:'+palette.bone.DEFAULT+';font:16px/1.55 Inter,system-ui,sans-serif}'+
  'header,main{max-width:65rem;margin:auto;padding:20px clamp(16px,4vw,44px)}header{border-bottom:1px solid '+palette.ink.line+'}nav,.row,form,.brand{display:flex;align-items:center;flex-wrap:wrap;gap:10px 22px}.brand img{width:42px;height:auto}h1,h2,h3{font-family:Space,system-ui,sans-serif;line-height:1.18}h1{font-size:clamp(2rem,6vw,3.2rem);margin:24px 0 8px}h3{margin:0}.row{justify-content:space-between}a{color:'+palette.electric.DEFAULT+'}nav a,summary,button{min-height:44px;padding:10px 0}nav a[aria-current]{color:'+palette.clay.DEFAULT+'}article,details{padding:16px 0;border-top:1px solid '+palette.ink.line+'}article p{margin:6px 0}b,dt,small,.muted{color:'+palette.bone.muted+'}small{font-size:.85rem}summary{cursor:pointer}form{align-items:end;margin:20px 0}label{display:grid;gap:4px}input,select,button{font:inherit;padding:8px 12px;min-height:44px;max-width:100%;border:1px solid '+palette.ink.outline+';border-radius:8px;background:'+palette.ink.soft+';color:inherit}button:disabled{opacity:.55;cursor:not-allowed}button{background:'+palette.clay.DEFAULT+';color:'+palette.ink.DEFAULT+';cursor:pointer}dd{margin:0 0 8px}article,code{overflow-wrap:anywhere}:focus-visible{outline:3px solid '+palette.electric.DEFAULT+';outline-offset:3px}.skip{position:absolute;left:-9999px}.skip:focus{left:12px}.hold{border-left:3px solid '+palette.clay.DEFAULT+';padding-left:10px}';
function document(view: View, content: string) {
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="referrer" content="same-origin"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+titles[view]+' | M3MM Operations</title><style>'+css+'</style>'+
    '<a class="skip" href="#main">Skip to content</a><header><div class="brand"><img src="/official-logo.png" alt="M3MM"><span>Private workspace / Operations</span></div><nav aria-label="Operations">'+
    Object.entries(titles).map(([key,title])=>'<a href="'+base+(key==='mission'?'':'/'+key)+'"'+(view===key?' aria-current="page"':'')+'>'+title+'</a>').join('')+
    '</nav></header><main id="main"><h1>'+titles[view]+'</h1>'+content+'</main></html>';
}
export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const access = await authorizeOwner(request,env);
  if (!access.ok) return denied(access);
  const reply = (body: string, status=200) => privateResponse(new Response(body,{status,headers:{
    'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
  }}));

  const url=new URL(request.url), path=url.pathname.replace(/\/$/,'');
  const uuidV4=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  const requestId=env.OPERATIONS_REFRESH_REQUEST_ID ?? '';
  const submissionEnabled=uuidV4.test(requestId) && Boolean(env.OPERATIONS_REFRESH) && env.OPERATIONS_REFRESH_SUBMIT==='true';
  const id=url.searchParams.get('run') ?? '';
  if(path===base+'/hourly-schedule'){
    const scheduler=env.HOURLY_SCHEDULER;
    if(!scheduler) return reply('Hourly schedule control is unavailable.',503);
    const endpoint='https://scheduler.internal/refresh-private-m3mm-operations';
    if(request.method==='POST'){
      if(request.headers.get('Origin')!==url.origin) return reply('Origin denied',403);
      const desired=url.searchParams.get('state');
      const revision=url.searchParams.get('revision')??'';
      if(!['ACTIVE','PAUSED'].includes(desired??'') || !/^[a-zA-Z0-9_-]{1,80}$/.test(revision)) return reply('Invalid schedule request',400);
      try{
        const result=await scheduler.fetch(new Request(endpoint,{method:'PUT',headers:{'Content-Type':'application/json','If-Match':'"'+revision+'"'},body:JSON.stringify({state:desired}),signal:AbortSignal.timeout(8000),redirect:'manual'}));
        if(result.status!==200 && result.status!==204 && result.status!==412) return reply('Schedule change unconfirmed. Reopen the hourly schedule to check its state.',503);
        return privateResponse(new Response(null,{status:303,headers:{Location:result.status===412?path+'?outcome=stale':path}}));
      }catch{return reply('Schedule change unconfirmed. Reopen the hourly schedule to check its state.',503);}
    }
    if(request.method!=='GET') return reply('Method unavailable',405);
    try{
      const response=await scheduler.fetch(new Request(endpoint,{signal:AbortSignal.timeout(8000),redirect:'manual'}));
      if(response.status!==200) throw new Error();
      const row=await readJson(response,4096) as {state:string;revision:string};
      if(!['ACTIVE','PAUSED'].includes(row.state)||typeof row.revision!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(row.revision)) throw new Error();
      const paused=row.state==='PAUSED';
      const notice=url.searchParams.get('outcome')==='stale'?'<p role="status">This form was out of date. Check the current schedule below before making another change.</p>':'';
      return reply(document('automations','<h2>Hourly snapshot refresh</h2>'+notice+'<p>Schedule '+(paused?'paused':'active')+'</p><form method="post" action="'+path+'?state='+(paused?'ACTIVE':'PAUSED')+'&amp;revision='+row.revision+'"><button>'+(paused?'Resume':'Pause')+'</button></form>'));
    }catch{return reply('The scheduler could not confirm the hourly schedule state.',503);}
  }
  if (path===base+'/refresh' && env.OPERATIONS_REFRESH) {
    if (!uuidV4.test(id)) return reply('Invalid run ID',400);
    if (request.method==='POST' && request.headers.get('Origin')!==url.origin) return reply('Origin denied',403);
    if (request.method==='POST' && (!submissionEnabled || id!==requestId)) return reply('Manual refresh is closed. Existing receipts remain available.',403);
    if (!['GET','POST'].includes(request.method)) return reply('Method unavailable',405);
    const location=base+'/refresh?run='+id;
    try {
      const remote=await env.OPERATIONS_REFRESH.fetch(new Request('https://operations-refresh.internal/refresh/'+id,{
        method:request.method,redirect:'manual',signal:AbortSignal.timeout(10000)
      }));
      if (!remote.ok) throw new Error();
      if (request.method==='POST') return privateResponse(new Response(null,{status:303,headers:{Location:location}}));
      const result=await readJson(remote,4096) as {id?:string;state?:string};
      const states=new Map([['ACCEPTED','Queued'],['RUNNING','Running'],['VERIFIED','Snapshot validation passed'],['PUBLISHED_VERIFIED','Private snapshot published and verified'],['FAILED','Refresh failed']]);
      const label=states.get(result.state??'');
      if(result.id!==id || !label) throw new Error();
      let retry='';
      if(result.state==='FAILED'){
        retry=submissionEnabled && requestId!==id
          ? '<form method="post" action="'+base+'/refresh?run='+requestId+'"><button>Retry refresh</button><span>Use the currently authorized run '+requestId+'</span></form>'
          : '<p>Retry requires a new authorized refresh run. This receipt records the failed attempt.</p>';
      }
      const receipt=reply(document('mission','<h2>Snapshot refresh</h2><p>'+label+'</p><p>Run '+id+'</p><a href="'+location+'">Check result</a>'+retry));
      if (result.state==='ACCEPTED' || result.state==='RUNNING') receipt.headers.set('Refresh','5; url='+location);
      return receipt;
    } catch {
      // A lost acknowledgement can follow admission. Reload must only look up the existing ID.
      if (request.method==='POST') return privateResponse(new Response(null,{status:303,headers:{Location:location}}));
      return reply(document('mission','<h2>Snapshot refresh</h2><p>The runner could not confirm this request.</p><p>Run '+id+'</p><a href="'+location+'">Check this run again</a>'),503);
    }
  }
  if (request.method !== 'GET') return reply('Read-only workspace',405);
  const view = path===base?'mission':path===base+'/progress'?'progress':path===base+'/cockpit'?'cockpit':path===base+'/automations'?'automations':path===base+'/tools'?'tools':null;
  if(!view) return reply('Page not found',404);
  if(view==='cockpit') return reply(document(view,'<p>Open <strong>COCKPIT.html</strong> from your fleet checkout in the browser profile where you keep your board.</p><p>Press <kbd>L</kbd> to open the work log. The board and log stay in that browser. This workspace has no access to either.</p><section><h2>Your local tools are preserved</h2><p>Open the original <strong>MISSION_CONTROL.html</strong> in the same browser profile for pinned projects, incidents, the device-local spending ledger, session history, command palette and change reel. They have not been deleted or uploaded here.</p><p>Cockpit keeps its kanban board, quick add, priorities, notes, metrics, work log, undo/redo and JSON backup/import tools. Use its own backup before changing browser profiles or storage.</p><p>The hosted workspace cannot open a local file directly. Use your fleet checkout or existing local Hub launcher. Browser storage migration is not enabled.</p></section>'));
  let snapshot: Snapshot | null;
  try {
    snapshot=await env.FLEET_SNAPSHOT?.get<Snapshot>('current','json') ?? null;
    if(!snapshot || !Array.isArray(snapshot.projects) || !Array.isArray(snapshot.jobs)) throw new Error();
    if(view==='tools') return reply(document(view,referenceView(snapshot,url)));
    const receiptLink = uuidV4.test(requestId) && env.OPERATIONS_REFRESH
      ? '<p><a href="'+base+'/refresh?run='+requestId+'">Check snapshot run</a></p>'
      : '';
    if(view==='automations') return reply(document(view,receiptLink+automationsView(snapshot,submissionEnabled ? requestId : '',Boolean(env.HOURLY_SCHEDULER))));
    const progress=view==='progress';
    const intro=progress?'Implementation preparation and release acceptance are recorded separately.':'Review client delivery and environment work. Department and hold labels come from the registry and do not establish payment status.';
    return reply(document(view,'<p>'+intro+'</p><small>Registry observation '+dateLabel(snapshot.sourceDate)+' · Snapshot prepared '+dateLabel(snapshot.generated)+'</small>'+
      (progress?'':(submissionEnabled?refreshForm(requestId):'')+receiptLink+overview(snapshot)+prioritiesView(snapshot)+activityView(snapshot)+jobsView(snapshot))+projectsView(snapshot,url,progress)));
  } catch {
    return reply(document(view,'<p>Fleet records are unavailable. Check the private snapshot source.</p>'),503);
  }
};
