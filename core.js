/* Roman Survey Lab core: mission registry, checks, state, save/load, reports */
(function(){
const R=window.RSL={missions:[],NUM:{},MCQ:{},TXT:{},ACT:{},
 C:{c:2.998e5,G:6.674e-11,MPC:3.086e22,MSUN:1.989e30,AU:1.496e11,PC:3.086e16,LY:9.461e15,ME:5.972e24,MJ:1.898e27}};
R.add=m=>{R.missions.push(m);for(const k of['NUM','MCQ','TXT','ACT'])Object.assign(R[k],m[k]||{})};
const mean=R.mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
R.sd=(a,pop)=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-(pop?0:1)))};
const esc=R.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sci=R.sci=(x,html=true,d=3)=>{if(!isFinite(x))return '—';if(x===0)return '0';const a=Math.abs(x);if(a>=1e-2&&a<1e5)return x.toLocaleString('en-US',{maximumSignificantDigits:d});const e=Math.floor(Math.log10(a));const m=(x/10**e).toPrecision(d);return html?`${m}×10<sup>${String(e).replace('-','−')}</sup>`:`${m}×10^${e}`};
R.parseNum=s=>{if(s==null)return NaN;let t=String(s).trim().replace(/,/g,'').replace(/\s+/g,'').replace(/−/g,'-');t=t.replace(/^(-?[\d.]+)?(?:[×xX*·])?10(?:\^|\*\*)\(?([-+]?\d+)\)?$/,(_,m,e)=>(m||'1')+'e'+e);if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?%?$/i.test(t))return NaN;return parseFloat(t)};
R.fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
R.rng=seed=>{let s=seed;return()=>(s=s*16807%2147483647)/2147483647};
R.gauss=r=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)};

/* ---------- state ---------- */
const blank=()=>({v:2,name:'',cur:null,stages:{},ans:{},ok:{},fb:{},tries:{},firstTry:{},badges:{},excl:[],data:{},started:new Date().toLocaleString(),modified:false});
function migrate(st){st=Object.assign(blank(),st);if(typeof st.stage==='number'){st.stages.a3128=st.stage;delete st.stage}if(st.view==='m'&&!st.cur)st.cur='a3128';delete st.view;const b={};for(const k in st.badges)b[/^\d+$/.test(k)?'a3128:'+k:k]=st.badges[k];st.badges=b;st.v=2;return st}
let S=blank();
try{const raw=localStorage.getItem('roman-lab-v1');if(raw)S=migrate(JSON.parse(raw))}catch(e){}
try{const h=window.claude?.hot?.data;if(h&&h.v)S=migrate(h)}catch(e){}
Object.defineProperty(R,'S',{get:()=>S});
const persist=R.persist=()=>{try{localStorage.setItem('roman-lab-v1',JSON.stringify(S))}catch(e){}};
try{window.claude?.hot?.snapshot?.(()=>S)}catch(e){}
const M=()=>R.missions.find(m=>m.id===S.cur);
const stageDone=(m,i)=>m.stages[i].items.every(id=>S.ok[id]);
const unlocked=(m,i)=>i===0||stageDone(m,i-1);
const nBadges=()=>Object.keys(S.badges).length;
const totalStages=()=>R.missions.reduce((s,m)=>s+m.stages.length,0);

/* ---------- patches ---------- */
R.patch=(glyph,uid)=>{const fs=glyph.length>3?15:glyph.length>1?24:30;return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="pg${uid}" cx=".35" cy=".3"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#000"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#d71920"/><circle cx="50" cy="50" r="39" fill="url(#pg${uid})"/>${[...Array(12)].map((_,k)=>`<line x1="50" y1="50" x2="${(50+30*Math.cos(k*Math.PI/6)).toFixed(1)}" y2="${(50+30*Math.sin(k*Math.PI/6)).toFixed(1)}" stroke="#fff" stroke-opacity=".28" stroke-width="${k%2?1:2}"/>`).join('')}<circle cx="50" cy="50" r="24" fill="#000" stroke="#fff" stroke-width="1.5"/><text x="50" y="${50+fs*.36}" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${esc(glyph)}</text></svg>`};

/* ---------- item renderers ---------- */
const fbHtml=id=>{const f=S.fb[id];return `<p class="fb ${f?(f.ok?'ok':'bad'):''}">${f?f.msg:''}</p>`};
function qNum(id){const d=R.NUM[id];return `<div class="q ${S.ok[id]?'ok':''}"><label for="in-${id}">${S.ok[id]?'<span class=tag>✓ checked</span>':''}${d.l}</label><div class="row"><input id="in-${id}" inputmode="decimal" autocomplete="off" value="${esc(S.ans[id]??'')}" placeholder="e.g. 1.9e27 or 1.9×10^27"><span class="unit">${d.u}</span><button type="button" data-check="${id}">Check</button></div>${fbHtml(id)}</div>`}
function hash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function qMcq(id){const d=R.MCQ[id],a=S.ans[id];return `<div class="q ${S.ok[id]?'ok':''}"><span class="qt">${S.ok[id]?'<span class=tag>✓</span>':''}${d.q}</span><div class="opts">${d.o.map((o,k)=>[o,k]).sort((x,y)=>hash(id+x[1]).localeCompare(hash(id+y[1]))).map(([o,k])=>`<button type="button" data-mcq="${id}" data-k="${k}" class="${a===k?(o[1]?'pick-ok':'pick-bad'):''}">${o[0]}</button>`).join('')}</div><p class="fb ${a!=null?(d.o[a][1]?'ok':'bad'):''}">${a!=null?d.o[a][2]:''}</p></div>`}
function qTxt(id){const d=R.TXT[id],v=S.ans[id]||'';return `<div class="q ${S.ok[id]?'ok':''}"><label for="in-${id}">${S.ok[id]?'<span class=tag>✓ saved</span>':''}${d.q}</label><textarea id="in-${id}" data-txt="${id}">${esc(v)}</textarea><div class="row" style="margin-top:8px"><button type="button" data-savetxt="${id}">Save response</button><span class="unit" id="cnt-${id}">${v.length} / ${d.min} characters minimum</span></div>${fbHtml(id)}</div>`}
function qAct(id){const d=R.ACT[id];return `<div class="q ${S.ok[id]?'ok':''}"><span class="qt">${S.ok[id]?'<span class=tag>✓</span>':''}${d.l}</span><button type="button" data-act="${id}">${d.btn||'Check'}</button>${fbHtml(id)}</div>`}
R.Q=id=>R.NUM[id]?qNum(id):R.MCQ[id]?qMcq(id):R.TXT[id]?qTxt(id):qAct(id);
R.label=id=>R.NUM[id]?.l||R.MCQ[id]?.q||R.TXT[id]?.q||R.ACT[id]?.l||id;

/* ---------- figures lifecycle ---------- */
let RO=[],raf=0;
R.observe=(el,fn)=>{const ro=new ResizeObserver(fn);ro.observe(el);RO.push(ro)};
R.anim=frame=>{const red=matchMedia('(prefers-reduced-motion: reduce)').matches;let last=0;const loop=t=>{const dt=last?Math.min(t-last,50):0;last=t;frame(dt);if(!red)raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return()=>{if(red)frame(0)}};
function teardown(){RO.forEach(r=>r.disconnect());RO=[];cancelAnimationFrame(raf)}
R.canvas=(cv,draw)=>{const f=cv.parentNode,ctx=cv.getContext('2d');const size=()=>{const d=devicePixelRatio||1;cv.width=f.clientWidth*d;cv.height=f.clientHeight*d;ctx.setTransform(d,0,0,d,0,0);draw(ctx,f.clientWidth,f.clientHeight)};R.observe(f,size);return()=>draw(ctx,f.clientWidth,f.clientHeight)};

/* ---------- views ---------- */
const app=document.getElementById('app');
const CHAPTERS=[[0,'How heavy is a photograph?'],[12,'Weigh a galaxy cluster'],[65,'Why L2?'],[103,'Block a star'],[139,'Planets by lensing'],[177,'Distance ladder'],[219,'Twelve spikes'],[247,'Data downlink'],[283,'Observing proposal']];
function hub(){const cards=R.missions.map(m=>{const done=m.stages.filter((_,i)=>stageDone(m,i)).length,n=m.stages.length;return `<div class="card live${done===n?' done':''}"><span class="k">${m.code}</span><h3>${m.title}</h3><p>${m.desc}</p><div class="bar"><b style="width:${done/n*100}%"></b></div><span class="k">${done} of ${n} stages${m.course?' · '+m.course:''}</span><button class="${done?'':'go'}" type="button" data-open="${m.id}">${done===n?'Review mission':done?'Continue mission':'Start mission'}</button></div>`}).join('');
 const shelf=R.missions.map(m=>`<div class="shelfrow"><h3>${m.title}</h3><div class="shelf">${m.stages.map((s,i)=>`<div class="patch ${S.badges[m.id+':'+i]?'':'off'}">${R.patch(s.badge[1],m.id+i)}${s.badge[0]}</div>`).join('')}</div></div>`).join('');
 app.innerHTML=`<section class="hero"><svg id="heroSvg" aria-label="Illustrated Roman deep field with galaxies and 12-spike stars"></svg><div class="plate"><h1>Roman Survey Lab</h1><p>Eight missions built on the first images from NASA’s Nancy Grace Roman Space Telescope. Earn a patch for every stage you clear.</p><div class="stats"><div><b>${nBadges()}/${totalStages()}</b><span>patches</span></div><div><b>${R.missions.filter(m=>m.stages.every((_,i)=>stageDone(m,i))).length}/${R.missions.length}</b><span>missions complete</span></div></div></div></section>
<section class="band gut brief-band"><div class="brief"><div class="brief-vid"><video id="briefVid" controls preload="metadata" playsinline poster="roman-explainer-poster.jpg"><source src="roman-explainer.mp4" type="video/mp4">Your browser can’t play this video.</video></div><div class="brief-side"><div class="kicker">Mission briefing · 5 min</div><h2>Start here</h2><p class="why" style="margin-top:8px">A five-minute tour of the physics behind every mission. Jump to the one you’re about to fly.</p><ol class="chapters">${CHAPTERS.map(ch=>`<li><button type="button" data-seek="${ch[0]}"><span class="mono">${Math.floor(ch[0]/60)}:${String(ch[0]%60).padStart(2,'0')}</span>${ch[1]}</button></li>`).join('')}</ol></div></div></section>
<section class="band gut" style="max-width:1340px;margin:0 auto"><h2>Missions</h2><p class="why" style="margin-top:8px">Start with Weigh a galaxy cluster or Why L2 if you are in AP Physics 1. Fly the rest in any order.</p><div class="grid">${cards}</div></section>
<section class="band gut" style="max-width:1340px;margin:0 auto;padding-top:0"><div class="row" style="display:flex;flex-wrap:wrap;gap:12px;align-items:end;justify-content:space-between"><h2>Mission patches</h2><button type="button" id="fullRep">Download full lab report</button></div>${shelf}<div id="repOut" style="margin-top:16px"></div></section>`;
 drawHero()}
function mission(){const m=M(),i=Math.min(S.stages[m.id]||0,m.stages.length-1),st=m.stages[i],last=m.stages.length-1;
 app.innerHTML=`<div class="mgrid gut"><aside class="side"><ol class="steps-nav">${m.stages.map((s,k)=>`<li><button type="button" data-stage="${k}" class="${stageDone(m,k)?'done':''}" ${k===i?'aria-current="step"':''} ${unlocked(m,k)?'':'disabled'}><span class="dot">${stageDone(m,k)?'✓':k+1}</span>${s.t}</button></li>`).join('')}</ol><div class="consts"><h4>Constants</h4>${(m.consts||[]).map(c=>`<div><span>${c[0]}</span><span class="mono">${c[1]}</span></div>`).join('')}</div></aside>
<article class="stage"><div class="kicker">${m.code} · stage ${i+1} of ${m.stages.length}</div><h2>${st.t}</h2><div style="margin-top:16px">${st.body()}</div>
${i===last?`<div class="box note" style="margin-top:24px"><b>Turn in.</b> Download your lab report for this mission, open the file, and print it or save it as a PDF.</div><div class="row" style="display:flex;flex-wrap:wrap;gap:10px"><button class="go" type="button" id="repBtn">Download lab report</button><button type="button" id="repView">View report here</button></div><div id="repOut" style="margin-top:16px"></div>`:''}
<div class="nextbar"><button type="button" data-stage="${i-1}" ${i?'':'hidden'}>← Back</button>${stageDone(m,i)?(i<last?`<button class="go" type="button" data-stage="${i+1}">Next: ${m.stages[i+1].t} →</button>`:'<span class="chip">Mission complete</span>'):`<span class="unit">Complete every checkpoint to unlock the next stage</span>`}</div></article></div>`;
 try{st.init&&st.init()}catch(e){console.error(e)}}
const render=R.render=()=>{teardown();document.getElementById('cadet').value=S.name;document.getElementById('badgeCount').textContent=nBadges()+(nBadges()===1?' patch':' patches');if(location.hash==='#teacher'&&R.teacherView){R.teacherView(app);return}S.cur&&M()?mission():hub()};
window.addEventListener('hashchange',()=>{render();scrollTo(0,0)});

function drawHero(){const s=document.getElementById('heroSvg');const draw=()=>{const W=s.clientWidth,H=s.clientHeight;const rnd=R.rng(7);let g='';
 const cols=['#ffd9c2','#ffffff','#ff8a7a','#cfd8ff','#ffffff','#ffe9dc'];
 for(let k=0;k<Math.round(W*H/1800);k++){const x=rnd()*W,y=rnd()*H,r=.4+rnd()*1.2;g+=`<circle cx="${x|0}" cy="${y|0}" r="${r.toFixed(1)}" fill="${cols[k%6]}" opacity="${(.25+rnd()*.5).toFixed(2)}"/>`}
 for(let k=0;k<Math.round(W*H/9000);k++){const x=rnd()*W,y=rnd()*H,a=2+rnd()*6,b=a*(.3+rnd()*.6);g+=`<ellipse cx="${x|0}" cy="${y|0}" rx="${a.toFixed(1)}" ry="${b.toFixed(1)}" transform="rotate(${(rnd()*180)|0} ${x|0} ${y|0})" fill="url(#gal${k%3})"/>`}
 const cx=W*.68,cy=H*.42;for(let k=0;k<26;k++){const ang=rnd()*6.28,d=Math.abs(rnd()+rnd()-1)*Math.min(W,H)*.32;const x=cx+Math.cos(ang)*d,y=cy+Math.sin(ang)*d*.7,a=6+rnd()*14;g+=`<ellipse cx="${x|0}" cy="${y|0}" rx="${a.toFixed(1)}" ry="${(a*(.6+rnd()*.35)).toFixed(1)}" transform="rotate(${(rnd()*180)|0} ${x|0} ${y|0})" fill="url(#ell)"/>`}
 g+=`<ellipse cx="${cx}" cy="${cy}" rx="30" ry="22" fill="url(#ell)"/><path d="M${cx+46} ${cy-30} q24 26 6 58" stroke="#8fd0ff" stroke-width="2.5" fill="none" opacity=".75"/>`;
 const star=(x,y,L)=>{let o='';for(let k=0;k<12;k++){const a=k*Math.PI/6+Math.PI/12,l=L*(k%2?.55:1);o+=`<line x1="${x}" y1="${y}" x2="${(x+Math.cos(a)*l).toFixed(1)}" y2="${(y+Math.sin(a)*l).toFixed(1)}" stroke="#fff6ea" stroke-width="${k%2?.8:1.3}" opacity=".85"/>`}return o+`<circle cx="${x}" cy="${y}" r="${L/9}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${L/4}" fill="url(#glow)"/>`};
 g+=star(W*.22,H*.24,70)+star(W*.9,H*.78,46)+star(W*.47,H*.86,34)+star(W*.08,H*.62,28)+star(W*.58,H*.12,24);
 let det='';const dw=Math.min(W*.075,64),dh=dw;for(let row=0;row<3;row++)for(let c=0;c<6;c++){const off=Math.abs(c-2.5);const x=W*.42+(c-3)*dw*1.08+dw*.04,y=H*.16+row*dh*1.08+off*off*dh*.07;det+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" fill="none" stroke="#d71920" stroke-opacity=".85" stroke-width="1"/>`}
 s.innerHTML=`<defs><radialGradient id="sky" cx=".7" cy=".4" r=".9"><stop offset="0" stop-color="#2a0a0c"/><stop offset=".55" stop-color="#0a0404"/><stop offset="1" stop-color="#000"/></radialGradient><radialGradient id="ell"><stop offset="0" stop-color="#fff1dc"/><stop offset=".35" stop-color="#ffb27a" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient><radialGradient id="glow"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>${['#ffd7c4','#c9d4ff','#ff7a6e'].map((c,k)=>`<radialGradient id="gal${k}"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs><rect width="${W}" height="${H}" fill="url(#sky)"/>${g}${det}<text x="${(W*.42-dw*3).toFixed(0)}" y="${(H*.16-8).toFixed(0)}" font-family="JetBrains Mono,monospace" font-size="13" fill="#ff5a60">Wide Field Instrument · 18 detectors</text>`};R.observe(s,draw)}

/* ---------- checking ---------- */
function award(){for(const m of R.missions)m.stages.forEach((s,i)=>{const k=m.id+':'+i;if(stageDone(m,i)&&!S.badges[k]){S.badges[k]=new Date().toLocaleString();toast(s.badge,k)}})}
function toast(b,k){const L=document.getElementById('toasts');while(L.children.length>2)L.firstChild.remove();const d=document.createElement('div');d.className='toast';d.innerHTML=R.patch(b[1],'t'+k.replace(':',''))+`<div><div class="unit">Patch earned</div><b style="font:700 19px Space Grotesk,sans-serif">${b[0]}</b></div>`;L.appendChild(d);setTimeout(()=>d.remove(),4200)}
function within(v,d){const e=d.exp();if(d.abs!=null)return Math.abs((d.signless?Math.abs(v):v)-(d.signless?Math.abs(e):e))<=d.abs;return Math.abs(v/e-1)<=d.tol}
function diagnose(v,d){if(d.hint){const h=d.hint(v);if(h)return h}const e=d.exp();const r=Math.abs(v/e);if(!isFinite(r)||r===0)return 'Not quite. Recheck each step.';const L=Math.log10(r);
 if(v*e<0&&!d.signless)return 'Check your sign.';
 for(const k of[3,6,9,12])if(Math.abs(Math.abs(L)-k)<.08)return `You are off by a factor of 10^${k}. That is a unit-conversion signature: check every prefix (km → m, nm → m, mas → rad)${k>=6?'; a squared quantity squares its conversion':''}.`;
 if(Math.abs(r-3)<.15||Math.abs(r-1/3)<.05)return 'Off by a factor of 3: check where a 3 belongs.';
 if(Math.abs(r-2)<.1||Math.abs(r-.5)<.05)return 'Off by a factor of 2: check where a ½ or a 2 belongs.';
 if(Math.abs(r-4)<.2||Math.abs(r-.25)<.02)return 'Off by a factor of 4: check for a squared factor of 2.';
 if(r>.8&&r<1.25)return 'Close, but outside tolerance. Carry more significant figures through the intermediate steps.';
 return 'Not yet. Work it again step by step and check units at each line.'}
const setFirst=id=>{if(S.ok[id]&&S.firstTry[id]==null)S.firstTry[id]=S.tries[id]===1};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.seek!=null){const v=document.getElementById('briefVid');if(v){v.currentTime=+b.dataset.seek;v.play().catch(()=>{})}return}
 if(b.dataset.open){S.cur=b.dataset.open;persist();render();scrollTo(0,0);return}
 if(b.dataset.stage!=null){const k=+b.dataset.stage,m=M();if(k>=0&&unlocked(m,k)){S.stages[m.id]=k;persist();render();scrollTo(0,0)}return}
 if(b.dataset.check){const id=b.dataset.check,d=R.NUM[id],raw=document.getElementById('in-'+id).value;S.ans[id]=raw;const v=R.parseNum(raw);S.tries[id]=(S.tries[id]||0)+1;
  if(isNaN(v))S.fb[id]={ok:0,msg:'Enter a number, like 1.9e27 or 1.9×10^27 (no units in the box).'};
  else if(within(v,d)){S.ok[id]=1;setFirst(id);S.fb[id]={ok:1,msg:`Correct. Expected ≈ ${sci(d.exp())} ${d.u}.`}}
  else{S.ok[id]=0;S.fb[id]={ok:0,msg:diagnose(v,d)}}
  done();return}
 if(b.dataset.mcq){const id=b.dataset.mcq,k=+b.dataset.k;S.ans[id]=k;S.tries[id]=(S.tries[id]||0)+1;S.ok[id]=R.MCQ[id].o[k][1]?1:0;setFirst(id);done();return}
 if(b.dataset.savetxt){const id=b.dataset.savetxt,v=(S.ans[id]||'').trim();if(v.length>=R.TXT[id].min){S.ok[id]=1;S.fb[id]={ok:1,msg:'Saved. You can still revise it; press Save again after editing.'}}else{S.ok[id]=0;S.fb[id]={ok:0,msg:`Develop this more: at least ${R.TXT[id].min} characters, with specific numbers or physics.`}}done();return}
 if(b.dataset.act){const id=b.dataset.act;S.tries[id]=(S.tries[id]||0)+1;const r=R.ACT[id].run();S.ok[id]=r.ok?1:0;setFirst(id);S.fb[id]={ok:r.ok,msg:r.msg};done();return}
 if(b.id==='repBtn')downloadReport([S.cur]);if(b.id==='fullRep')downloadReport(R.missions.map(m=>m.id));
 if(b.id==='repView')document.getElementById('repOut').innerHTML=`<div class="report">${reportBody([S.cur])}</div>`});
app.addEventListener('input',e=>{const t=e.target;if(t.dataset.txt){S.ans[t.dataset.txt]=t.value;const c=document.getElementById('cnt-'+t.dataset.txt);if(c)c.textContent=t.value.length+' / '+R.TXT[t.dataset.txt].min+' characters minimum';persist()}});
R.invalidate=(ids,msg)=>ids.forEach(k=>{if(S.ok[k]){S.ok[k]=0;S.fb[k]={ok:0,msg:msg||'Your inputs changed. Check again.'}}});
function done(){award();persist();const y=scrollY;render();scrollTo(0,y)}
document.getElementById('cadet').addEventListener('input',e=>{S.name=e.target.value;persist()});
document.getElementById('homeBtn').onclick=()=>{S.cur=null;persist();if(location.hash){location.hash=''}else{render();scrollTo(0,0)}};

/* ---------- save / load ---------- */
function pack(){return JSON.stringify({app:'roman-survey-lab',v:2,saved:new Date().toLocaleString(),state:S,sig:hash(JSON.stringify(S)+'|nancy-grace')})}
function unpack(txt){let o;txt=txt.trim();try{o=JSON.parse(txt)}catch(e){try{o=JSON.parse(decodeURIComponent(escape(atob(txt))))}catch(e2){return null}}if(!o||o.app!=='roman-survey-lab'||!o.state)return null;const st=migrate(o.state);if(hash(JSON.stringify(o.state)+'|nancy-grace')!==o.sig)st.modified=true;return st}
const fname=()=>(S.name.trim()||'cadet').replace(/[^\p{L}\p{N} ._-]/gu,'').slice(0,40);
/* inside Claude: the downloads capability; anywhere else (GitHub Pages): a normal browser download */
const browserSave={save:async({filename,data})=>{const u=URL.createObjectURL(new Blob([data],{type:/\.json$/.test(filename)?'application/json':'text/html'}));const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return{status:'saved'}}};
let DL=window.claude?.use?null:browserSave;if(window.claude?.use)(async()=>{try{DL=await window.claude.use('downloads')}catch(e){DL=null}})();
function modal(html){const L=document.getElementById('layer');L.innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div>${html}<div style="display:flex;justify-content:flex-end;margin-top:14px"><button type="button" id="mClose">Close</button></div></div></div>`;document.getElementById('mClose').onclick=()=>L.innerHTML='';return L}
document.getElementById('saveBtn').onclick=async()=>{const data=pack();if(DL){try{await DL.save({filename:`Roman Lab - ${fname()}.json`,data});modal('<h3>Progress saved</h3><p>Keep the .json file somewhere safe, like your Google Drive. Use Load to pick up where you left off on any computer.</p>');return}catch(e){if(e&&e.code==='declined')return}}
 const code=btoa(unescape(encodeURIComponent(data)));modal(`<h3>Save code</h3><p>File saving isn’t available here. Copy this code into a document you keep, and paste it into Load next time.</p><textarea readonly id="codeTa" class="mono" style="font-size:12px">${code}</textarea><button type="button" id="cpCode" style="margin-top:8px">Copy code</button> <span class="unit" id="cpMsg"></span>`);document.getElementById('cpCode').onclick=async()=>{const msg=document.getElementById('cpMsg');try{await navigator.clipboard.writeText(code);msg.textContent='Copied.'}catch(e){document.getElementById('codeTa').select();msg.textContent='Select all and copy.'}}};
document.getElementById('loadBtn').onclick=()=>{modal(`<h3>Load progress</h3><p>Choose your saved .json file, or paste a save code.</p><input type="file" id="ldFile" accept=".json,.txt,application/json"><textarea id="ldTa" placeholder="…or paste a save code here" style="margin-top:12px;min-height:90px"></textarea><button class="go" type="button" id="ldGo" style="margin-top:8px">Load</button><p class="fb bad" id="ldMsg"></p>`);
 const apply=t=>{const st=unpack(t);if(!st){document.getElementById('ldMsg').textContent='That file or code is not a Roman Survey Lab save.';return}S=st;persist();document.getElementById('layer').innerHTML='';render();scrollTo(0,0)};
 document.getElementById('ldFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>apply(String(r.result));r.readAsText(f)};document.getElementById('ldGo').onclick=()=>apply(document.getElementById('ldTa').value)};

/* ---------- report ---------- */
function reportBody(ids){const st=n=>S.ok[n]?(S.firstTry[n]?'✓ first try':`✓ after ${S.tries[n]} tries`):(S.tries[n]?`not yet (${S.tries[n]} tries)`:'not attempted');
 const ans=n=>R.NUM[n]?(S.ans[n]!=null?esc(S.ans[n])+' '+R.NUM[n].u:'—'):R.MCQ[n]?(S.ans[n]!=null?esc(R.MCQ[n].o[S.ans[n]][0]):'—'):R.TXT[n]?`<div style="white-space:pre-wrap;border-left:3px solid #ccc;padding-left:10px">${esc(S.ans[n]||'—')}</div>`:(R.ACT[n].show?R.ACT[n].show():(S.ok[n]?'passed':'—'));
 const td='style="border-bottom:1px solid #ddd;padding:6px 8px;vertical-align:top;text-align:left;white-space:normal"';
 const ms=R.missions.filter(m=>ids.includes(m.id));
 return `<h2 style="font:700 28px Space Grotesk,sans-serif">Roman Survey Lab report</h2><p><b>Student:</b> ${esc(S.name||'(no name entered)')}<br><b>Report generated:</b> ${new Date().toLocaleString()} · <b>Started:</b> ${esc(S.started)}<br><b>Patches earned:</b> ${nBadges()} of ${totalStages()}<br><b>Save file integrity:</b> ${S.modified?'<span style="color:#b00020">a loaded save file had been edited outside the lab</span>':'verified'}</p>
 ${ms.map(m=>`<h2 style="font:700 22px Space Grotesk,sans-serif;margin:28px 0 4px;border-top:3px solid #d71920;padding-top:10px">${m.code}: ${m.title}</h2><p>Stages complete: ${m.stages.filter((_,i)=>stageDone(m,i)).length} of ${m.stages.length}</p>${m.summary?`<p><b>Key results:</b> ${m.summary()}</p>`:''}
 ${m.stages.map((s,i)=>`<h3 style="font:700 17px Space Grotesk,sans-serif;margin:18px 0 6px">${i+1}. ${s.t}</h3><table style="width:100%;border-collapse:collapse;font-size:14px"><tbody>${s.items.map(n=>`<tr><td ${td} width="45%">${R.label(n)}</td><td ${td}>${ans(n)}</td><td ${td} width="18%">${st(n)}</td></tr>`).join('')}</tbody></table>`).join('')}`).join('')}`}
async function downloadReport(ids){const one=ids.length===1?R.missions.find(m=>m.id===ids[0]).code+' ':'';const html=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Roman Lab Report - ${esc(fname())}</title><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;600&display=swap" rel="stylesheet"><style>body{font:15px/1.5 Inter,sans-serif;color:#111;max-width:860px;margin:24px auto;padding:0 20px}@media print{.np{display:none}}</style></head><body><p class="np"><button onclick="window.print()" style="font:600 15px sans-serif;padding:10px 16px">Print or save as PDF</button></p>${reportBody(ids)}</body></html>`;
 if(DL){try{await DL.save({filename:`Roman Lab Report - ${one}${fname()}.html`,data:html});return}catch(e){if(e&&e.code==='declined')return}}
 document.getElementById('repOut').innerHTML=`<p class="fb bad">Downloading isn’t available here, so the report is shown below. Show it to your teacher or screenshot it.</p><div class="report">${reportBody(ids)}</div>`}
R.saveFile=async(filename,data)=>{if(DL){try{await DL.save({filename,data});return}catch(e){if(e&&e.code==='declined')return}}modal('<h3>Download unavailable</h3><p>Saving files isn’t available in this view. Open the site in claude.ai on a computer to download.</p>')};
R.boot=()=>{if(S.cur&&!M())S.cur=null;render()};
})();
