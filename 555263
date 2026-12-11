(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const PS=[2.1,3.4,4.70,6.3,8.1,11.2,14.5,18.9,22.0,27.5,35.0,45.0];
const FOLD={A:4.70,B:11.2,C:27.5};
const MV10=-4.05,AV=0.20;
const rP=R.rng(17);
const CEPH=PS.map((P,i)=>({id:'LMC-V'+String(i+1).padStart(2,'0'),P,m:+(-2.43*(Math.log10(P)-1)+14.63+0.08*R.gauss(rP)).toFixed(3)}));
const ls=(()=>{const x=CEPH.map(c=>Math.log10(c.P)-1),y=CEPH.map(c=>c.m),mx=R.mean(x),my=R.mean(y);let sxy=0,sxx=0;x.forEach((v,i)=>{sxy+=(v-mx)*(y[i]-my);sxx+=(v-mx)**2});const a=sxy/sxx;return{a,b:my-a*mx}})();
const shape=ph=>ph<.15?1-ph/.15:(ph-.15)/.85; /* 0 = brightest */
const LC={};for(const k in FOLD){const P=FOLD[k],r=R.rng(k.charCodeAt(0)*31),c=CEPH.find(c=>c.P===P),amp=.55+.1*(k==='C'),ph0=r();LC[k]=[...Array(70)].map(()=>{const t=r()*120;return[+t.toFixed(3),+(c.m-amp/2+amp*shape(((t/P+ph0)%1+1)%1)+.02*R.gauss(r)).toFixed(3)]}).sort((a,b)=>a[0]-b[0])}
const mu=()=>ls.b-MV10,mu0=()=>mu()-AV,dpc=m=>10**(m/5+1);

const NUM={
 k2a:{l:'Period of Cepheid A',u:'days',exp:()=>FOLD.A,tol:.015,hint:v=>[2,3,.5].some(f=>Math.abs(v/(FOLD.A*f)-1)<.03)?'That is a multiple or fraction of the true period (an alias). Check that the folded curve shows exactly one rise and one fall.':null},
 k2b:{l:'Period of Cepheid B',u:'days',exp:()=>FOLD.B,tol:.015,hint:v=>[2,3,.5].some(f=>Math.abs(v/(FOLD.B*f)-1)<.03)?'That is an alias of the true period: one cycle should appear once across the fold.':null},
 k2c:{l:'Period of Cepheid C',u:'days',exp:()=>FOLD.C,tol:.015,hint:v=>[2,.5].some(f=>Math.abs(v/(FOLD.C*f)-1)<.03)?'That is an alias of the true period.':null},
 k3a:{l:'Slope of your best-fit line, m versus (log₁₀P − 1)',u:'mag/dex',exp:()=>ls.a,abs:.2,hint:v=>v>0?'Longer-period Cepheids are brighter, which means smaller magnitudes: the slope should be negative.':null},
 k3b:{l:'Fitted mean magnitude at P = 10 days (the intercept at log₁₀P − 1 = 0)',u:'mag',exp:()=>ls.b,abs:.06},
 k4a:{l:'Distance modulus μ = m − M at P = 10 days (no dust correction)',u:'mag',exp:mu,abs:.07,hint:v=>Math.abs(v-(ls.b+MV10))<.1?'Subtracting a negative: m − (−4.05) = m + 4.05.':null},
 k4b:{l:'Distance from that modulus',u:'pc',exp:()=>dpc(mu()),tol:.04,hint:v=>Math.abs(v/(10**(mu()/5))-1)<.05?'You dropped the +1 in the exponent: d = 10^(μ/5 + 1) pc.':null},
 k4c:{l:'Distance modulus after removing A_V = 0.20 mag of dust',u:'mag',exp:mu0,abs:.07,hint:v=>Math.abs(v-(mu()+AV))<.05?'Dust makes stars look fainter (larger m). Remove it by subtracting A_V.':null},
 k4d:{l:'Dust-corrected distance to the LMC',u:'pc',exp:()=>dpc(mu0()),tol:.04},
 k4e:{l:'That distance in light-years (1 pc = 3.262 ly)',u:'ly',exp:()=>dpc(mu0())*3.2616,tol:.04},
 k4f:{l:'Percent difference from the accepted 163,000 ly',u:'%',exp:()=>(dpc(mu0())*3.2616-163000)/163000*100,abs:3,signless:1},
 k5b:{l:'If you ignored the 0.20 mag of dust, by what percent would your distance be too large?',u:'%',exp:()=>(10**(AV/5)-1)*100,abs:.6}
};
const MCQ={
 k1a:{q:'Why are Cepheid variables called “standard candles”?',o:[['Their pulsation period reveals their true brightness, so comparing it with how bright they look gives their distance',1,'Right. Measure the period, know the luminosity, then the inverse-square law gives the distance.'],['They all have exactly the same brightness',0,'Their brightness varies a lot; it is predictable from the period.'],['They burn at a constant rate like a candle',0,'They pulsate, getting brighter and fainter every few days.']]},
 k1b:{q:'In 1912 Henrietta Swan Leavitt found the period–brightness link using Cepheids in the Magellanic Clouds. Why were those stars the perfect sample?',o:[['They are all at nearly the same distance from us, so differences in apparent brightness are real differences in luminosity',1,'Exactly. The LMC is small compared with its distance, so distance cancels out of the comparison.'],['They are the closest Cepheids to Earth',0,'Many Milky Way Cepheids are much closer.'],['Only Magellanic Cloud Cepheids pulsate',0,'Cepheids pulsate everywhere; Polaris is one.']]},
 k5a:{q:'In a crowded field, a faint neighbor star can blend into the Cepheid’s light. How does blending bias your distance?',o:[['The Cepheid looks brighter than it is, so you underestimate its distance',1,'Right: extra light lowers the apparent magnitude m, which lowers μ and the distance. Roman’s sharp images reduce blending.'],['The Cepheid looks fainter, so you overestimate the distance',0,'Blending adds light; it never removes it.'],['No effect, because the period is unchanged',0,'The period is fine, but m is wrong.']]},
 k5c:{q:'Roman observes in the near-infrared. Why does that help Cepheid distances?',o:[['Dust dims infrared light much less than visible light, so the extinction correction (and its uncertainty) is smaller',1,'Yes. Infrared Cepheid distances are more accurate largely for this reason.'],['Cepheids only pulsate in the infrared',0,'They pulsate at all wavelengths.'],['Infrared light travels faster',0,'All light travels at c.']]},
 k6b:{q:'How do Cepheid distances help measure the expansion rate of the universe (the Hubble constant)?',o:[['They calibrate brighter standard candles, like Type Ia supernovae, which reach far enough to measure expansion',1,'Right: the cosmic distance ladder. Each rung calibrates the next.'],['Cepheids are visible in the most distant galaxies',0,'They are too faint beyond about 40 Mpc.'],['Cepheid periods change with the universe’s expansion',0,'Their periods reflect stellar physics, not expansion.']]}
};
const TXT={
 k5d:{q:'Name the largest remaining uncertainty in your LMC distance and estimate its size in percent. Use one number from this mission.',min:120},
 k6a:{q:'Summarize your measurement as claim, evidence, and reasoning: the distance you found, the data and fit behind it, and the physics that connects them.',min:180}
};

function folder(){const cv=document.getElementById('foldCv'),rawCv=document.getElementById('rawCv'),sel=document.getElementById('cSel'),sl=document.getElementById('pSl'),fine=document.getElementById('pFine');
 const P=()=>+sl.value+ +fine.value;
 const drawRaw=R.canvas(rawCv,(ctx,W,H)=>{const d=LC[sel.value],mL=44,mR=12,mT=12,mB=26,ys=d.map(p=>p[1]),y0=Math.min(...ys)-.05,y1=Math.max(...ys)+.05;const X=t=>mL+t/120*(W-mL-mR),Y=m=>mT+(m-y0)/(y1-y0)*(H-mT-mB);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.fillStyle='#a3a3a3';ctx.font='12px "JetBrains Mono",monospace';for(let t=0;t<=120;t+=30)ctx.fillText(t+' d',X(t)-10,H-8);ctx.fillText(y0.toFixed(1),4,mT+10);ctx.fillText(y1.toFixed(1),4,H-mB);
  ctx.fillStyle='#ff3b42';for(const [t,m] of d){ctx.beginPath();ctx.arc(X(t),Y(m),3,0,7);ctx.fill()}ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText('Raw observations over 120 days (brighter is up)',mL,mT+12)});
 const drawFold=R.canvas(cv,(ctx,W,H)=>{const d=LC[sel.value],p=P(),mL=44,mR=12,mT=12,mB=26,ys=d.map(q=>q[1]),y0=Math.min(...ys)-.05,y1=Math.max(...ys)+.05;const X=ph=>mL+ph/2*(W-mL-mR),Y=m=>mT+(m-y0)/(y1-y0)*(H-mT-mB);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.fillStyle='#a3a3a3';ctx.font='12px "JetBrains Mono",monospace';for(let ph=0;ph<=2;ph+=.5)ctx.fillText(ph.toFixed(1),X(ph)-8,H-8);
  for(const [t,m] of d){const ph=(t/p)%1;for(const k of[0,1]){ctx.fillStyle=k?'rgba(255,59,66,.45)':'#ff3b42';ctx.beginPath();ctx.arc(X(ph+k),Y(m),3,0,7);ctx.fill()}}
  ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText(`Folded at P = ${p.toFixed(2)} d (phase shown twice)`,mL,mT+12);
  document.getElementById('pOut').textContent=p.toFixed(2)+' d'});
 sel.onchange=()=>{drawRaw();drawFold()};sl.oninput=fine.oninput=drawFold}
function pl(){const f=document.getElementById('plFig'),a=document.getElementById('slA'),b=document.getElementById('slB');
 const draw=()=>{const W=f.clientWidth,H=f.clientHeight,mL=52,mR=16,mT=16,mB=40,x0=.2,x1=1.75,y0=12.2,y1=16.2;const X=v=>mL+(v-x0)/(x1-x0)*(W-mL-mR),Y=m=>mT+(m-y0)/(y1-y0)*(H-mT-mB);
 const A=+a.value,B=+b.value;let rss=0;CEPH.forEach(c=>{rss+=(c.m-(A*(Math.log10(c.P)-1)+B))**2});
 let ax='';for(const v of[.25,.5,.75,1,1.25,1.5])ax+=`<text x="${X(v)}" y="${H-mB+18}" text-anchor="middle" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${v}</text>`;for(let m=12.5;m<=16;m+=.5)ax+=`<text x="${mL-8}" y="${Y(m)+4}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${m.toFixed(1)}</text><line x1="${mL}" x2="${W-mR}" y1="${Y(m)}" y2="${Y(m)}" stroke="#1c1c1c"/>`;
 f.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${ax}<line x1="${X(x0)}" y1="${Y(A*(x0-1)+B)}" x2="${X(x1)}" y2="${Y(A*(x1-1)+B)}" stroke="#fff" stroke-width="2"/>${CEPH.map(c=>`<circle cx="${X(Math.log10(c.P))}" cy="${Y(c.m)}" r="6" fill="#ff3b42"><title>${c.id}: P = ${c.P} d, m = ${c.m}</title></circle>`).join('')}<text x="${W-mR}" y="${H-6}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">log₁₀ P (days)</text><text x="${mL}" y="12" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">mean V magnitude (brighter is up)</text><text x="${W-mR-4}" y="${mT+16}" text-anchor="end" font-size="13" fill="#e5e5e5" font-family="JetBrains Mono,monospace">sum of squared residuals ${rss.toFixed(3)}</text></svg>`;
 document.getElementById('slAo').textContent=A.toFixed(2);document.getElementById('slBo').textContent=B.toFixed(2)};
 a.oninput=b.oninput=draw;R.observe(f,draw);
 const tsv=()=>['ID\tPeriod_days\tmean_V_mag',...CEPH.map(c=>`${c.id}\t${c.P}\t${c.m}`)].join('\n');
 document.getElementById('copyPL').onclick=async()=>{const m=document.getElementById('copyPLMsg');try{await navigator.clipboard.writeText(tsv());m.textContent='Copied. Paste into cell A1 of a new sheet.'}catch(e){m.textContent='Copy was blocked here. Open the box below and select the text.'}}}

const stages=[
{t:'Mission briefing',badge:['Leavitt’s Heir','LMC'],items:['k1a','k1b'],body:()=>`<p class="lead">Roman spent about 28 hours imaging the bar of the Large Magellanic Cloud with all eight filters, capturing 10 to 15 million stars, including variable stars that dim and brighten very regularly.</p>
<p>Some of those are <b>Cepheid variables</b>: giant stars that pulsate with periods of days to weeks. In 1912, Henrietta Swan Leavitt discovered that longer-period Cepheids are more luminous. That one fact unlocked distances across the universe.</p>
<div class="box idea"><b>Your mission.</b> Find Cepheid periods by folding light curves, fit Leavitt’s law, and measure the distance to the LMC. Then compare with the accepted 163,000 light-years and hunt down your errors.</div>${Q('k1a')}${Q('k1b')}`},
{t:'Find the periods',badge:['Period Finder','P'],items:['k2a','k2b','k2c'],init:folder,body:()=>`<p class="lead">The observations are scattered over 120 days. To find a period, guess it, then “fold” the data: plot each point at its phase, (time ÷ period) minus the whole cycles.</p>
<div class="box idea"><b>Folding.</b> At the wrong period the folded points scatter randomly. At the right period they line up into one clean curve: a sharp rise and a slow decline.</div>
<p class="why">Light curves simulated in the style of real LMC Cepheid surveys, 70 observations each.</p>
<div class="ctl" style="margin-bottom:6px"><div><label for="cSel">Cepheid</label><select id="cSel" style="font:16px Inter;padding:8px;border-radius:8px;background:var(--panel);color:var(--ink);border:1px solid var(--line)"><option value="A">Cepheid A</option><option value="B">Cepheid B</option><option value="C">Cepheid C</option></select></div><div class="read">Trial period <b id="pOut"></b></div></div>
<div class="fig" style="min-height:180px"><canvas id="rawCv"></canvas></div><div class="fig" style="min-height:240px"><canvas id="foldCv"></canvas></div>
<div class="ctl"><div><label for="pSl">Coarse period (days)</label><input type="range" id="pSl" min="1" max="40" step="0.1" value="8"></div><div><label for="pFine">Fine adjust (±0.1 d)</label><input type="range" id="pFine" min="-0.1" max="0.1" step="0.002" value="0"></div></div>
<div class="box note"><b>Checkpoint.</b> Beware aliases: at exactly twice the true period you see two identical cycles. Look for one rise and one decline across phase 0 to 1.</div>${Q('k2a')}${Q('k2b')}${Q('k2c')}`},
{t:'Fit Leavitt’s law',badge:['Line Fitter','PL'],items:['k3a','k3b'],init:pl,body:()=>`<p class="lead">Twelve Cepheids in Roman’s LMC field, including your three. Fit a straight line to mean magnitude versus log₁₀ of period.</p>
<div class="box idea"><b>The period–luminosity relation.</b><div class="eq">m = a (log₁₀P − 1) + b</div><p class="why" style="margin:0">Writing (log₁₀P − 1) makes b the magnitude of a 10-day Cepheid. In Sheets: make a column of LOG10(P) − 1, then use SLOPE() and INTERCEPT().</p></div>
<div class="row" style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0"><button type="button" id="copyPL">Copy table for Google Sheets</button><span class="unit" id="copyPLMsg"></span></div>
<details style="margin-bottom:10px"><summary>Data table</summary><div class="scroll"><table><thead><tr><th>ID</th><th>Period (d)</th><th>Mean V mag</th></tr></thead><tbody>${CEPH.map(c=>`<tr><td>${c.id}</td><td class="num">${c.P}</td><td class="num">${c.m.toFixed(3)}</td></tr>`).join('')}</tbody></table></div></details>
<p>Use the sliders to eyeball a line first, then get exact values from your spreadsheet.</p>
<div class="fig" id="plFig" style="min-height:320px"></div><div class="ctl"><div><label for="slA">Slope a <b id="slAo"></b></label><input type="range" id="slA" min="-4" max="0" step="0.01" value="-1.5"></div><div><label for="slB">Intercept b <b id="slBo"></b></label><input type="range" id="slB" min="13.5" max="15.5" step="0.01" value="14.2"></div></div>${Q('k3a')}${Q('k3b')}`},
{t:'Distance to the LMC',badge:['Distance Ladder','μ'],items:['k4a','k4b','k4c','k4d','k4e','k4f'],body:()=>`<p class="lead">You know how bright a 10-day Cepheid looks in the LMC. Milky Way Cepheids, with distances from Gaia and Hubble parallaxes, tell you how bright one really is.</p>
<div class="box idea"><b>Absolute magnitude.</b> A 10-day Cepheid has M<sub>V</sub> = −4.05 (calibrated on nearby Cepheids; rounded for this lab).<br><br><b>Distance modulus.</b> The inverse-square law in magnitude form:<div class="eq">μ = m − M = 5 log₁₀(d / 10 pc)</div><div class="eq">d = 10<sup>(μ/5 + 1)</sup> pc</div></div>
<div class="box"><b>Worked example.</b> A star with m − M = 10.00 is at d = 10^(10/5 + 1) = 10³ pc = 1,000 pc.</div>${Q('k4a')}${Q('k4b')}
<div class="box idea"><b>Dust.</b> Dust in the LMC and our galaxy dims these Cepheids by about A<sub>V</sub> = 0.20 mag. The true modulus is μ₀ = μ − A<sub>V</sub>.</div>${Q('k4c')}${Q('k4d')}${Q('k4e')}${Q('k4f')}`},
{t:'Error analysis',badge:['Dust Buster','Av'],items:['k5a','k5b','k5c','k5d'],body:()=>`<p class="lead">Your answer is probably within a few percent of 163,000 ly. Which effects could push it off?</p>${Q('k5a')}${Q('k5b')}${Q('k5c')}${Q('k5d')}`},
{t:'Debrief',badge:['Cepheid Surveyor','★'],items:['k6b','k6a'],body:()=>`<p class="lead">Your measurement is the second rung of the cosmic distance ladder, the same method used to measure the expansion of the universe.</p>${Q('k6b')}${Q('k6a')}`}
];
R.add({id:'ceph',code:'Cepheids in the LMC',title:'Distance ladder',course:'AP Physics 1 + Precalculus',desc:'Fold light curves, fit Leavitt’s law, and measure the distance to the galaxy in Roman’s LMC image.',
 consts:[['M_V (P = 10 d)','−4.05 mag'],['A_V','0.20 mag'],['1 pc','3.262 ly'],['Accepted d','163,000 ly']],stages,NUM,MCQ,TXT,
 summary:()=>S().ok.k4d?`Fit slope ${ls.a.toFixed(2)}, 10-day magnitude ${ls.b.toFixed(2)}; LMC distance ≈ ${Math.round(dpc(mu0())).toLocaleString()} pc = ${Math.round(dpc(mu0())*3.2616/1000)},000 ly.`:''});
})();
