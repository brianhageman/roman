(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const snr=(s,b,t)=>t>0?s*t/Math.sqrt((s+b)*t):0;
const FOV=0.281,ACS=0.0032;
const NUM={
 o2a:{l:'A star delivers 100 photons/s with negligible background. S/N after 100 s?',u:'',exp:()=>100,tol:.01,hint:v=>Math.abs(v-1e4)<10?'That is the number of photons N. S/N = N / √N = √N.':null},
 o2b:{l:'A faint galaxy: S = 2 photons/s, background B = 20 photons/s, t = 1000 s. S/N?',u:'',exp:()=>snr(2,20,1000),tol:.02,hint:v=>Math.abs(v-Math.sqrt(2000))<1?'You left out the background noise: it adds to the denominator.':null},
 o2c:{l:'Exposure time to reach S/N = 5 for S = 0.5 photons/s and B = 20 photons/s',u:'s',exp:()=>25*(20.5)/0.25,tol:.02},
 o3a:{l:'With S = 1 and B = 10 photons/s, how long to reach S/N = 10?',u:'s',exp:()=>100*11/1,tol:.02},
 o4a:{l:'Roman pointings needed to cover 20 square degrees (ignore overlap)',u:'pointings',exp:()=>20/FOV,abs:1},
 o4b:{l:'Total survey time with 72 pointings of 1000 s plus 60 s overhead each',u:'hours',exp:()=>72*1060/3600,tol:.02},
 o4c:{l:'Pointings needed with a Hubble camera of 0.0032 deg² field of view',u:'pointings',exp:()=>20/ACS,tol:.02}
};
const MCQ={
 o1a:{q:'Time on a major telescope is competitive. What do review panels look for first?',o:[['A clear, important science question that needs this telescope, and a plan that can actually answer it',1,'Right: significance, justification, feasibility.'],['The most targets possible',0,'More targets without a question is not a proposal.'],['The most famous team',0,'Panels judge the science and the plan.']]},
 o1b:{q:'When is Roman the right tool rather than Hubble or Webb?',o:[['When the science needs large areas of sky at high resolution, or repeated visits to many targets',1,'Yes. Roman’s field of view is about 100 times Hubble’s; Webb goes deeper on small fields.'],['Whenever you need the deepest possible image of one tiny object',0,'That is usually Webb.'],['Only for exoplanets',0,'Roman does dark energy, galaxies, stars, the solar system and much more.']]},
 o2d:{q:'To double your signal-to-noise ratio, you must expose…',o:[['4 times longer',1,'S/N grows as √t, so doubling S/N needs t × 4.'],['2 times longer',0,'S/N is proportional to √t, not t.'],['8 times longer',0,'Square the factor, don’t cube it.']]}
};
const TXT={
 o5a:{q:'Science question: what do you want to learn, and why does it matter?',min:150},
 o5b:{q:'Why Roman: what about Roman (field of view, infrared, resolution, cadence) makes this possible now?',min:120},
 o5c:{q:'Observing plan: targets or area, filters, exposure times with an S/N estimate, number of pointings, and total hours. Show your numbers.',min:180},
 o5d:{q:'Risks: what could go wrong (technical or scientific), and how would you still get useful results?',min:100},
 o6a:{q:'Peer review: read a classmate’s proposal and write a review that scores it 1–5 on each rubric line, with one specific strength and one specific improvement.',min:160},
 o6b:{q:'Response to reviewers: what did you change in your own proposal after review, and why?',min:100}
};
function etc(){const f=document.getElementById('etcFig'),ids=['eS','eB','eT'];const els=ids.map(i=>document.getElementById(i));
 const draw=()=>{const [s,b,t]=els.map(e=>+e.value);const W=f.clientWidth,H=f.clientHeight,mL=48,mR=16,mT=16,mB=36,tmax=4000,smax=Math.max(10,snr(s,b,tmax)*1.1);const X=v=>mL+v/tmax*(W-mL-mR),Y=v=>mT+(1-v/smax)*(H-mT-mB);
 let d='';for(let i=0;i<=200;i++){const tt=tmax*i/200;d+=(i?'L':'M')+X(tt).toFixed(1)+' '+Y(snr(s,b,tt)).toFixed(1)}
 let ax='';for(let tt=0;tt<=tmax;tt+=1000)ax+=`<text x="${X(tt)}" y="${H-mB+18}" text-anchor="middle" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${tt}</text>`;const step=smax>40?20:smax>20?5:2;for(let v=0;v<=smax;v+=step)ax+=`<text x="${mL-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${v}</text><line x1="${mL}" x2="${W-mR}" y1="${Y(v)}" y2="${Y(v)}" stroke="#1c1c1c"/>`;
 const v=snr(s,b,t);document.getElementById('eSo').textContent=s+' ph/s';document.getElementById('eBo').textContent=b+' ph/s';document.getElementById('eTo').textContent=t+' s';
 f.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${ax}${smax>5?`<line x1="${mL}" x2="${W-mR}" y1="${Y(5)}" y2="${Y(5)}" stroke="#35d48d" stroke-dasharray="4 4"/><text x="${W-mR-4}" y="${Y(5)-6}" text-anchor="end" font-size="12" fill="#35d48d" font-family="Inter,sans-serif">detection threshold S/N = 5</text>`:''}<path d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="${X(t)}" cy="${Y(v)}" r="7" fill="#ff3b42"/><text x="${X(t)+10}" y="${Y(v)-10}" font-size="13" fill="#fff" font-family="JetBrains Mono,monospace">S/N = ${v.toFixed(1)}</text><text x="${W-mR}" y="${H-6}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">exposure time (s)</text></svg>`};
 els.forEach(e=>e.oninput=draw);R.observe(f,draw)}
const sl=(id,l,min,max,step,v)=>`<div><label for="${id}">${l} <b id="${id}o"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
const RUB=[['Significance','The question matters and is clearly stated'],['Why Roman','The proposal needs Roman’s specific strengths'],['Feasibility','Exposure times, S/N and total hours are calculated and realistic'],['Risk awareness','Problems are anticipated with a fallback'],['Clarity','A non-specialist on the panel could follow it']];
const stages=[
{t:'Mission briefing',badge:['Proposer','Q'],items:['o1a','o1b'],body:()=>`<p class="lead">Roman’s Core Community Surveys begin in January 2027. Astronomers worldwide will compete for observing time and dig through the data. In this capstone, you write a Roman observing proposal and defend it before a review panel of your classmates.</p>
<div class="box idea"><b>Your mission.</b> Learn the photon statistics that decide exposure times, plan a survey footprint with Roman’s real field of view, write a proposal, then review and revise.</div>${Q('o1a')}${Q('o1b')}`},
{t:'Counting photons',badge:['Photon Counter','√N'],items:['o2a','o2b','o2c','o2d'],body:()=>`<p class="lead">Light arrives as individual photons, at random. Random counts have built-in noise.</p>
<div class="box idea"><b>Poisson noise.</b> If you expect N photons, the uncertainty is √N.<br>With source rate S and background rate B (photons per second) over time t:<div class="eq">S/N = ${fr('S t','√((S + B) t)')}</div><p class="why" style="margin:0">Solving for the time to reach a target S/N: t = (S/N)² (S + B) / S².</p></div>
<div class="box"><b>Worked example.</b> S = 10 photons/s, B = 30 photons/s, t = 400 s: S/N = 4000 / √16000 = 31.6.</div>${Q('o2a')}${Q('o2b')}${Q('o2c')}${Q('o2d')}`},
{t:'Exposure time calculator',badge:['Exposure Planner','S/N'],items:['o3a'],init:etc,body:()=>`<p class="lead">Real proposals use an exposure time calculator. Here is a simple one. Watch how S/N grows with time, and how background slows it down.</p>
<div class="fig" id="etcFig" style="min-height:300px"></div><div class="ctl">${sl('eS','Source rate S',0.2,20,0.2,2)}${sl('eB','Background B',0,100,1,20)}${sl('eT','Exposure t',10,4000,10,1000)}</div>${Q('o3a')}`},
{t:'Plan the footprint',badge:['Survey Planner','FOV'],items:['o4a','o4b','o4c'],body:()=>`<p class="lead">Roman’s Wide Field Instrument covers 0.281 square degrees in a single pointing, about 1.4 times the area of the full Moon.</p>
<div class="box idea"><b>Survey arithmetic.</b> Pointings = area ÷ field of view (round up, and real surveys add overlap). Each pointing costs its exposure time plus overhead to slew and settle.</div>${Q('o4a')}${Q('o4b')}${Q('o4c')}<p class="why">That last number is why a survey like this was impractical before Roman.</p>`},
{t:'Write your proposal',badge:['Author','✎'],items:['o5a','o5b','o5c','o5d'],body:()=>`<p class="lead">Write a short proposal. Pick something you are curious about: galaxy clusters like Abell 3128, star-forming regions like the Orion Nebula, the Milky Way’s center, the LMC, or something none of us thought of.</p>
<div class="box note"><b>Use your tools.</b> Estimate S/N with the calculator, count pointings with Roman’s field of view, and add up total hours. Panels reject plans without numbers.</div>${Q('o5a')}${Q('o5b')}${Q('o5c')}${Q('o5d')}`},
{t:'Review panel',badge:['Panelist','★'],items:['o6a','o6b'],body:()=>`<p class="lead">Swap proposals. Review like a real panel: specific, fair, and useful.</p>
<div class="scroll"><table><thead><tr><th>Criterion</th><th style="text-align:left">What earns a 5</th></tr></thead><tbody>${RUB.map(r=>`<tr><td>${r[0]}</td><td style="text-align:left;white-space:normal">${r[1]}</td></tr>`).join('')}</tbody></table></div>${Q('o6a')}${Q('o6b')}`}
];
R.add({id:'proposal',code:'Capstone',title:'Observing proposal',course:'Capstone',desc:'Use photon statistics and Roman’s field of view to write, review and defend a Roman proposal.',
 consts:[['Roman WFI field','0.281 deg²'],['Hubble ACS field','0.0032 deg²'],['Detection','S/N ≥ 5']],stages,NUM,MCQ,TXT});
})();
