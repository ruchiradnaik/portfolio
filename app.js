// Shared by every look: the bots, their scripts and how they behave. Each page defines av(kind), the bot drawing.
{
const BOTS=[
 {id:'guide',kind:'guide',name:'Guide',job:'Who Ruchir is'},
 {id:'builder',kind:'builder',name:'Builder',job:'What he has built'},
 {id:'engineer',kind:'engineer',name:'Engineer',job:'How he builds'},
 {id:'now',kind:'now',name:'Now',job:'What he is working on'},
 {id:'contact',kind:'contact',name:'Contact',job:'Hire or talk to him'}]

const GH='https://github.com/ruchiradnaik/'
const PROJECTS=[
 {name:'Software Factory (Kiln)',repo:'kiln',site:'https://ruchiradnaik.github.io/kiln/',what:'A software factory in your team\'s chat (Slack, Google Chat, Teams). Agents plan, build, test and review in network-restricted containers; Claude builds and Codex reviews blind. 10 safety rules are checked in code, 175 tests, and a person merges every pull request.',tech:'Python, Docker'},
 {name:'Henchly',repo:'henchly',site:'https://ruchiradnaik.github.io/henchly/',what:'Open-source AI teammates you host yourself. Bots run on 6 model providers with encrypted, user-owned keys, learn jobs from skill files, and ask before they send, book, buy or delete. Web, desktop (macOS, Windows) and phone.',tech:'TypeScript, Hono, Postgres, Tauri'},
 {name:'Self-Healing APIs',pypi:'https://pypi.org/project/selfheal-api/',what:'Turns OpenTelemetry errors from a FastAPI service into GitHub issues, then has Claude Code agents plan, fix and review a draft PR for a person to approve. A rule-based gate decides what is safe to fix: 0 unsafe fix decisions in evaluation runs.',tech:'Python, FastAPI, OpenTelemetry'}]
const projects=ps=>`<ul class="projs">${ps.map(p=>`<li><b>${p.name}</b> <span class="tech">${p.tech}</span><br>${p.what}<br>${[p.site&&`<a href="${p.site}" target="_blank" rel="noopener">Site</a>`,p.pypi&&`<a href="${p.pypi}" target="_blank" rel="noopener">PyPI</a>`,p.repo&&`<a href="${GH}${p.repo}" target="_blank" rel="noopener">Code</a>`].filter(Boolean).join(' · ')}</li>`).join('')}</ul>`

// Each script is a list of events the bot plays on its own. chips = replies the visitor can pick.
const S={
 'guide.intro':[
  ['step','Noticed a new visitor'],['step','Read <code>about-ruchir.md</code>'],
  ['say','Hi, I am Guide. Ruchir built me and four other bots to introduce him, so you do not have to read a wall of text.'],
  ['say','Meet Ruchir Adnaik, an AI Engineer in Pune.<ul><li>At Equations Work he runs the company\'s AI gateway: one secured endpoint to every model, with MCP tools behind it.</li><li>On his own time he builds AI agents that write, test and fix code, with safety checks in code and a person making the final call.</li><li>He is a published co-author in applied AI (ICSIAIML 2025) and finishes his B.Tech in Computer Engineering in 2026.</li></ul>'],
  ['chips',[['What has he built?','hand:builder'],['Where has he worked?','guide.work'],['Who is he, really?','guide.story']]]],
 'guide.work':[
  ['user','Where has he worked?'],['step','Read <code>resume.pdf</code>'],
  ['say','<ul class="projs"><li><b>AI Engineer, Equations Work</b> <span class="tech">Mar 2026 to now, Pune</span><br>Runs LiteLLM as the company-wide AI gateway for the OpenWolfPack project, with a custom MCP server for the tools agents call. Made every request carry a valid JWT, set up Keycloak with roles, and built clients that issue 15-minute tokens. Automated tool publishing behind static analysis, compiler checks and vulnerability scans, stored in Azure Blob Storage.</li><li><b>Data Science Intern, Analyttica Datalabs</b> <span class="tech">Oct 2025 to Jan 2026, Bangalore</span><br>Improved an LLM Copilot\'s Text-to-SQL accuracy with metadata for a client dataset on an AWS Athena lakehouse, and fixed or optimized 12+ SQL queries for the iLeaps platform.</li></ul>'],
  ['chips',[['What has he built?','hand:builder'],['Who is he, really?','guide.story']]]],
 'guide.story':[
  ['user','Who is he, really?'],['step','Read <code>story.md</code>'],
  ['say','Ruchir is from Pune. He studied Computer Engineering at Vishwakarma University (B.Tech, 2022 to 2026, CGPA 8.22) and co-authored a paper at ICSIAIML 2025: an AI-powered adaptive learning coach for English language learners.'],
  ['say','What drives him: AI that people can trust with real work. Every system he builds lets agents do the work, while safety lives in code and a person makes the final call.'],
  ['chips',[['Show me his work','hand:builder'],['I want to talk to him','hand:contact']]]],
 'guide.idle':[['say','Still here? Most visitors start with what he has built. Want me to pass you to Builder?'],['chips',[['Yes, show me','hand:builder'],['Not now','guide.quiet']]]],
 'guide.quiet':[['user','Not now'],['say','Fine by me. I will stay quiet until you click something.']],
 'guide.back':[['say','Welcome back. You were reading about Ruchir. Pick up where you left off?'],['chips',[['What has he built?','hand:builder'],['How to reach him','hand:contact']]]],

 'builder.intro':[
  ['step','Read <code>resume.pdf</code>'],['step','Opened each project'],
  ['say','I am Builder. Three projects show what Ruchir does best: agents that do the work, safety rules in code, and a person who approves the result.'],
  ['say',projects(PROJECTS)],
  ['card','Open his GitHub?','All his public code, in a new tab.',GH],
  ['chips',[['How does he build?','hand:engineer'],['His work experience','hand:guide.work'],['Can I hire him?','hand:contact']]]],
 'builder.idle':[['say','Notice the pattern? In every one of his agent projects, the AI can never take a risky step on its own: a person merges the PR, approves the fix or OKs the action. Want Engineer to explain how he builds that?'],['chips',[['Yes','hand:engineer']]]],

 'engineer.intro':[
  ['step','Read his projects and <code>resume.pdf</code>'],
  ['say','I am Engineer. How Ruchir works:<ul><li><b>Safety in code, not in prompts.</b> Kiln checks 10 safety rules in code, each pinned by a test. Self-Healing APIs uses a rule-based gate: 0 unsafe fix decisions in evaluation. At work, every gateway request needs a valid JWT.</li><li><b>A person makes the final call.</b> His agents open draft PRs and ask for approval. They never merge or act on their own.</li><li><b>Simple first, then prove it.</b> He ships the smallest thing that works, tests it hard (175 tests in Kiln), and only grows it when real use asks.</li></ul>'],
  ['say','What he works with:<ul><li><b>AI:</b> LLMs, agents, multi-agent systems, RAG, MCP, LangChain, LangGraph, LiteLLM, llama.cpp, Hugging Face, fine-tuning, Claude Code, Codex</li><li><b>Code:</b> Python, TypeScript, SQL, FastAPI, Hono, React, PostgreSQL, Drizzle</li><li><b>Cloud:</b> Azure and Azure OpenAI, AWS Athena, Docker, Podman, GitHub Actions, Keycloak, OpenTelemetry</li></ul>'],
  ['chips',[['Show me the code','hand:builder'],['Can I hire him?','hand:contact']]]],
 'engineer.idle':[['say','Want the one-line version? He would rather delete code than add it.'],['chips',[['Talk to him','hand:contact']]]],

 'now.intro':[
  ['step','Checked his latest commits'],
  ['say','I am Now. Where Ruchir is today:<ul><li><b>At work:</b> AI Engineer at Equations Work since March 2026, running the LLM gateway, MCP tool server and Keycloak access for the OpenWolfPack project.</li><li><b>Studies:</b> final year of his B.Tech in Computer Engineering, ending in 2026.</li><li><b>Building:</b> open-source agent systems in public, plus this portfolio you are looking at.</li><li><b>Looking for:</b> roles and projects in AI engineering and agents.</li></ul>'],
  ['chips',[['Follow along','hand:contact']]]],

 'contact.intro':[
  ['step','Prepared a short intro for you'],
  ['say','I am Contact. Ruchir is open to roles and projects around AI agents and developer tools. Email: ruchiradnaik@gmail.com · <a href="https://www.linkedin.com/in/ruchir-adnaik" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://github.com/ruchiradnaik" target="_blank" rel="noopener">GitHub</a>'],
  ['card','Open his résumé?','A one-page PDF.','resume.pdf'],
  ['card','Write to Ruchir?','Opens your email app with a short message ready to edit.','mailto:ruchiradnaik@gmail.com?subject=Hello%20Ruchir'],
  ['chips',[['Start over','hand:guide']]]]}

const items=document.getElementById('items'),chips=document.getElementById('chips'),list=document.getElementById('list'),who=document.getElementById('who'),state=document.getElementById('state')
const bot=id=>BOTS.find(b=>b.id===id)
// Each bot keeps its own thread, queue and replies, so switching bots never loses or mixes up what one was saying.
const T={}
for(const b of BOTS){const el=document.createElement('div');el.className='thread';el.hidden=true;items.append(el);T[b.id]={el,queue:Promise.resolve(),busy:0,chips:'',started:false}}
const seen=new Set()
let cur='',idle=0
// A hidden tab throttles timers, so skip the pauses there: the content is complete when the visitor comes back.
const wait=ms=>document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches?Promise.resolve():new Promise(r=>setTimeout(r,ms))

list.innerHTML=BOTS.map((b,i)=>`<button class="row" id="row-${b.id}" data-id="${b.id}"><i class="num">${i+1}</i><span class="av">${av(b.kind)}<span class="dot"></span></span><div><b>${b.name}</b><small>${b.job}</small></div></button>`).join('')

function add(id,html,cls){const d=document.createElement('div');d.className=cls;d.innerHTML=html;T[id].el.append(d);if(id===cur)items.scrollTop=items.scrollHeight;return d}
function show(){const t=T[cur];chips.innerHTML=t.busy?'':t.chips;state.className='state'+(t.busy?' busy':'');state.lastElementChild.textContent=t.busy?'Working':'Ready'}
function setBusy(id,d){const t=T[id];t.busy+=d;document.getElementById('row-'+id).classList.toggle('talk',t.busy>0);if(id===cur)show()}

async function play(key){
 const id=key.split('.')[0],b=bot(id),t=T[id],script=S[key]
 if(!script)return
 setBusy(id,1);let next=''
 try{
  for(const [k,a,c,u] of script){
   if(k==='step'){const s=add(id,a,'step run');await wait(600);s.className='step'}
   else if(k==='user')add(id,a,'user')
   else if(k==='say'){const ty=add(id,`<span class="av">${av(b.kind)}</span><div class="bubble typing"><span></span><span></span><span></span></div>`,'bot talk');await wait(800);ty.classList.remove('talk');ty.lastElementChild.className='bubble';ty.lastElementChild.innerHTML=a;if(id===cur)items.scrollTop=items.scrollHeight}
   else if(k==='card'){
    add(id,`<h3>${a}</h3><p>${c}</p><div class="btns" data-u="${u}"><button class="btn pri">Approve</button><button class="btn">Not now</button></div>`,'card')}
   else if(k==='chips')next=a.map(([l,g])=>`<button class="chip" data-go="${g}">${l}</button>`).join('')
   await wait(300)}
 }finally{
  if(next)t.chips=next
  else if(!t.chips)t.chips=BOTS.filter(o=>o.id!==id).map(o=>`<button class="chip" data-go="hand:${o.id}">${o.job}</button>`).join('') // never leave a dead end
  setBusy(id,-1);if(id===cur)idle=0}
}
function run(key){const t=T[key.split('.')[0]];t.queue=t.queue.then(()=>play(key)).catch(()=>{})}

function openBot(id,from){
 if(!T[id])return
 if(cur)T[cur].el.hidden=true
 cur=id;idle=0;const b=bot(id)
 document.querySelectorAll('.row').forEach(r=>{r.classList.toggle('on',r.dataset.id===id);r.setAttribute('aria-current',r.dataset.id===id?'true':'false')})
 document.getElementById('row-'+id).classList.remove('wants')
 who.innerHTML=`<span class="av">${av(b.kind)}</span><b>${b.name}</b>`
 T[id].el.hidden=false;show()
 if(from)add(id,`${bot(from).name} passed you to ${b.name}`,'hand')
 if(!T[id].started){T[id].started=true;seen.add(id);run(id+'.intro')}
 items.scrollTop=items.scrollHeight
}

list.onclick=e=>{const r=e.target.closest('.row');if(r)openBot(r.dataset.id)}
chips.onclick=e=>{const c=e.target.closest('.chip');if(!c||T[cur].busy)return;const g=c.dataset.go
 if(g.startsWith('hand:')){const[to,scene]=g.slice(5).split('.');if(!scene)add(cur,c.textContent,'user');openBot(to,cur);if(scene)run(to+'.'+scene)}else run(g)}
// Card buttons work after any number of bot switches because one listener handles them all.
// Approve opens the link at once: a new tab, or this tab when the browser or an embedded viewer refuses new tabs.
function go(u){if(u.startsWith('mailto:')){location.href=u;return}const w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u}
items.addEventListener('click',e=>{const x=e.target.closest('.btns .btn');if(!x)return;const k=x.closest('.card'),u=x.parentElement.dataset.u,yes=x.classList.contains('pri'),tab=u.startsWith('mailto:')?'':' target="_blank" rel="noopener"'
 if(yes)go(u)
 k.classList.add('done');x.parentElement.outerHTML=`<p>${yes?`Approved and opened. <a href="${u}"${tab}>Open it again</a>.`:'Skipped.'}</p>`})

// Proactive: a quiet visitor gets one nudge per bot; a bot the visitor has not met waves from the list.
setInterval(()=>{if(T[cur].busy||document.hidden)return;idle++
 if(idle===14&&S[cur+'.idle']&&!seen.has(cur+'.idle')){seen.add(cur+'.idle');run(cur+'.idle')}
 if(idle===24){const n=BOTS.find(b=>!seen.has(b.id));if(n)document.getElementById('row-'+n.id).classList.add('wants')}},1000)
let away=0
document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(away&&Date.now()-away>20000&&!T.guide.busy){openBot('guide');run('guide.back')}})

openBot('guide')
}
