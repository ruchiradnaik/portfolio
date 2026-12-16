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
 {name:'Kiln',cat:'agents',repo:'kiln',site:'https://ruchiradnaik.github.io/kiln/',what:'A software factory in your team\'s chat (Slack, Google Chat, Teams). Agents plan, build, test and review in network-restricted containers; Claude builds and Codex reviews blind. 10 safety rules are checked in code, 175 tests, and a person merges every pull request.',tech:'Python, Docker'},
 {name:'Self-Healing APIs',cat:'agents',pypi:'https://pypi.org/project/selfheal-api/',what:'Turns OpenTelemetry errors from a FastAPI service into GitHub issues, then has Claude Code agents plan, fix and review a draft PR for a person to approve. A rule-based gate decides what is safe to fix: 0 unsafe fix decisions in evaluation runs.',tech:'Python, FastAPI, OpenTelemetry'},
 {name:'Henchly',cat:'agents',repo:'henchly',site:'https://ruchiradnaik.github.io/henchly/',what:'Open-source AI teammates you host yourself. Bots run on 6 model providers with encrypted, user-owned keys, learn jobs from skill files, and ask before they send, book, buy or delete. Web, desktop (macOS, Windows) and phone.',tech:'TypeScript, Hono, Postgres, Tauri'},
 {name:'PULSE',cat:'agents',repo:'PULSE',what:'Plan for multiplayer AI coding: shared visibility into what every developer\'s agent session is doing on one codebase.',tech:'Plan'},
 {name:'CodeSentinel AI',cat:'llm',repo:'CodeSentinal',what:'AI development assistant for automated code fixing, project generation and chat, with 118 tests and CI.',tech:'Python, Streamlit, Docker'},
 {name:'Research RAG',cat:'llm',repo:'Research_RAG',what:'Multimodal RAG over long research PDFs (50+ pages), covering both text and figures.',tech:'Python'},
 {name:'Recruitment voice form',cat:'llm',repo:'fill_form_fixed',what:'Asks candidates questions in conversation, confirms each answer before saving, and outputs JSON, CSV and PDF.',tech:'Python, Streamlit'},
 {name:'AI Career Coach',cat:'llm',repo:'AI-Career-Coach',what:'Career-advice chatbot built on résumés, LinkedIn profiles and job descriptions.',tech:'Python, LLMs, RAG'},
 {name:'AWS ECR CI/CD',cat:'more',repo:'AWS-ECR-CI-CD',what:'A Node.js app with a pipeline that builds and pushes to AWS ECR.',tech:'JavaScript, AWS'},
 {name:'ML pipelines',cat:'ml',repo:'ML-PIPELINES',what:'Regression and classification models trained and served from small apps.',tech:'Python, scikit-learn'},
 {name:'Textual entailment',cat:'ml',repo:'Textual-Entailment-Recognition-System',what:'NLP system that decides whether a hypothesis follows from a premise: entailment, contradiction or neutral.',tech:'Transformers'},
 {name:'Object classification',cat:'ml',repo:'TeachableMachine-ObjectClassification-Python',what:'Object classification in Python with a Teachable Machine model.',tech:'Python'},
 {name:'Student performance',cat:'ml',repo:'student-performance-prediction',what:'Predicts student performance from study and background features.',tech:'Python, ML'},
 {name:'House prices',cat:'ml',repo:'house-price-prediction',what:'Predicts house prices from property features.',tech:'Python, ML'},
 {name:'Hotel management',cat:'more',repo:'hotel-management-system',what:'Manages hotel bookings, rooms and customers.',tech:'Python'},
 {name:'Mood analyzer',cat:'ml',repo:'Mood_Analyzer',what:'Analyzes mood and activity, then recommends music.',tech:'Python, notebooks'},
 {name:'HackerRank daily',cat:'more',repo:'Hacker-Rank-Codes-Daily-Pro',what:'Daily HackerRank solutions.',tech:'Python'}]
const n=c=>PROJECTS.filter(p=>p.cat===c).length
const AREAS=[['agents','AI agent systems'],['llm','LLM apps and RAG'],['ml','Machine learning and NLP'],['more','Cloud and the basics']]
const CHIPS=k=>[...AREAS.filter(([a])=>a!==k).map(([a,t])=>[t,'builder.'+a]),['How does he build?','hand:engineer'],['Can I hire him?','hand:contact']]
const linkset=p=>[p.site&&`<a href="${p.site}" target="_blank" rel="noopener">Site</a>`,p.pypi&&`<a href="${p.pypi}" target="_blank" rel="noopener">PyPI</a>`,p.repo&&`<a href="${GH}${p.repo}" target="_blank" rel="noopener">Code</a>`].filter(Boolean).join(' · ')
const links=ps=>`<ul class="quick">${ps.map(p=>`<li><span>${p.name}</span><span>${linkset(p)}</span></li>`).join('')}</ul>`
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
  ['step','Opened <code>github.com/ruchiradnaik</code>'],['step',`Read ${PROJECTS.length} public projects`],
  ['say',`I am Builder. Ruchir has ${PROJECTS.length} public projects on <a href="${GH}" target="_blank" rel="noopener">GitHub</a>, in four areas. Every one is linked below; pick an area for the details.`],
  ['say',AREAS.map(([a,t])=>`<p><b>${t}</b></p>${links(PROJECTS.filter(p=>p.cat===a))}`).join('')],
  ['card','Open his GitHub?','All his public code, in a new tab.',GH],
  ['chips',[['AI agent systems','builder.agents'],['LLM apps and RAG','builder.llm'],['Machine learning and NLP','builder.ml'],['Cloud and the basics','builder.more'],['His work experience','hand:guide.work']]]],
 'builder.agents':[
  ['user','AI agent systems'],['step','Read the READMEs'],
  ['say','His main focus. Each one lets AI do real work, while a person keeps the final say:'],
  ['say',projects(PROJECTS.filter(p=>p.cat==='agents'))],
  ['chips',CHIPS('agents')]],
 'builder.llm':[
  ['user','LLM apps and RAG'],['step','Read the READMEs'],
  ['say','Apps built on language models and retrieval:'],
  ['say',projects(PROJECTS.filter(p=>p.cat==='llm'))],
  ['chips',CHIPS('llm')]],
 'builder.ml':[
  ['user','Machine learning and NLP'],['step','Read the READMEs'],
  ['say','Where he started: models, data and text:'],
  ['say',projects(PROJECTS.filter(p=>p.cat==='ml'))],
  ['chips',CHIPS('ml')]],
 'builder.more':[
  ['user','Cloud and the basics'],['step','Read the READMEs'],
  ['say','Infrastructure and fundamentals:'],
  ['say',projects(PROJECTS.filter(p=>p.cat==='more'))],
  ['chips',CHIPS('more')]],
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
const seen=new Set(),log={}
let cur='',busy=false,idle=0,queue=Promise.resolve()
const wait=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion:reduce)').matches?0:ms))
const bot=id=>BOTS.find(b=>b.id===id)

list.innerHTML=BOTS.map((b,i)=>`<button class="row" id="row-${b.id}" data-id="${b.id}"><i class="num">${i+1}</i><span class="av">${av(b.kind)}<span class="dot"></span></span><div><b>${b.name}</b><small>${b.job}</small></div></button>`).join('')

function add(html,cls){const d=document.createElement('div');d.className=cls;d.innerHTML=html;items.append(d);items.scrollTop=items.scrollHeight;return d}
function setBusy(on){busy=on;document.getElementById('row-'+cur)?.classList.toggle('talk',on);state.className='state'+(on?' busy':'');state.lastElementChild.textContent=on?'Working':'Ready'}

async function play(key){
 const b=bot(key.split('.')[0])
 setBusy(true);chips.innerHTML='';let next=''
 for(const [t,a,c,u] of S[key]){
  if(t==='step'){const s=add(a,'step run');await wait(700);s.className='step'}
  else if(t==='user')add(a,'user')
  else if(t==='say'){const ty=add(`<span class="av">${av(b.kind)}</span><div class="bubble typing"><span></span><span></span><span></span></div>`,'bot talk');await wait(900);ty.classList.remove('talk');ty.lastElementChild.className='bubble';ty.lastElementChild.innerHTML=a}
  else if(t==='card'){const k=add(`<h3>${a}</h3><p>${c}</p><div class="btns"><button class="btn pri">Approve</button><button class="btn">Not now</button></div>`,'card')
   k.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{k.className='card done';k.querySelector('.btns').innerHTML=`<p>${i?'Skipped.':u?'Approved. <a href="'+u+'" target="_blank" rel="noopener">Opening</a>.':'Approved. On the live site this opens the real link.'}</p>`;if(!i&&u)u.startsWith('mailto:')?location.href=u:window.open(u,'_blank','noopener')})}
  else if(t==='chips')next=a.map(([l,g])=>`<button class="chip" data-go="${g}">${l}</button>`).join('')
  await wait(350)}
 setBusy(false);if(next)chips.innerHTML=next;log[cur]=items.innerHTML;idle=0}

function run(key){queue=queue.then(()=>play(key))}

function open(id,from){
 if(cur)log[cur]=items.innerHTML
 cur=id;const b=bot(id)
 document.querySelectorAll('.row').forEach(r=>r.classList.toggle('on',r.dataset.id===id))
 document.getElementById('row-'+id).classList.remove('wants')
 who.innerHTML=`<span class="av">${av(b.kind)}</span><b>${b.name}</b>`
 items.innerHTML=log[id]||''
 if(from)add(`${bot(from).name} passed you to ${b.name}`,'hand')
 if(!seen.has(id)){seen.add(id);run(id+'.intro')}
}

list.onclick=e=>{const r=e.target.closest('.row');if(r&&!busy)open(r.dataset.id)}
chips.onclick=e=>{const c=e.target.closest('.chip');if(!c||busy)return;const g=c.dataset.go
 if(g.startsWith('hand:')){const[to,scene]=g.slice(5).split('.');if(!scene)add(c.textContent,'user');open(to,cur);if(scene)run(to+'.'+scene)}else run(g)}

// Proactive: a quiet visitor gets a nudge; a bot the visitor has not met waves from the sidebar.
setInterval(()=>{if(busy||document.hidden)return;idle++
 if(idle===14&&S[cur+'.idle']&&!seen.has(cur+'.idle')){seen.add(cur+'.idle');run(cur+'.idle')}
 if(idle===24){const n=BOTS.find(b=>!seen.has(b.id));if(n)document.getElementById('row-'+n.id).classList.add('wants')}},1000)
let away=0
document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(away&&Date.now()-away>20000&&!busy){open('guide');run('guide.back')}})

open('guide')
}
