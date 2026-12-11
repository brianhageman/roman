(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const C=2.998e8,K=1.381e-23,F=26e9,LAM=C/F,ETA=.6,DT=1.7,DR=18,PT=30,D=1.5e9,TS=150,EBN0=10;
const BITS=1.4e12*8;
const gain=d=>ETA*(Math.PI*d/LAM)**2;
const fsl=d=>(LAM/(4*Math.PI*d))**2;
const pr=(pt,dt,dr,d)=>pt*gain(dt)*gain(dr)*fsl(d);
const rmax=(p,ts)=>p/(K*ts*EBN0);
const P0=pr(PT,DT,DR,D),R0=rmax(P0,TS);
const NUM={
 d2a:{l:'Bits Roman sends down per day (1 byte = 8 bits; 1 TB = 10¹² bytes)',u:'bits',exp:()=>BITS,tol:.01},
 d2b:{l:'Average data rate if it streamed all day',u:'bits/s',exp:()=>BITS/86400,tol:.02},
 d2c:{l:'Required rate if ground contacts total only 8 hours per day',u:'bits/s',exp:()=>BITS/28800,tol:.02},
 d2d:{l:'One full-field image: 300 million pixels × 16 bits. Size in bits?',u:'bits',exp:()=>3e8*16,tol:.01},
 d2e:{l:'Equivalent number of full-field images per day',u:'images',exp:()=>BITS/(3e8*16),tol:.03},
 d3a:{l:'Wavelength of a 26 GHz Ka-band signal',u:'m',exp:()=>LAM,tol:.01},
 d3b:{l:'Gain of the 1.7 m spacecraft dish (η = 0.6)',u:'',exp:()=>gain(DT),tol:.03,hint:v=>Math.abs(v/(gain(DT)/ETA)-1)<.05?'Multiply by the efficiency η = 0.6.':null},
 d3c:{l:'Gain of the 18 m ground dish (η = 0.6)',u:'',exp:()=>gain(DR),tol:.03},
 d3d:{l:'Ground dish gain in decibels, 10 log₁₀(G)',u:'dBi',exp:()=>10*Math.log10(gain(DR)),abs:.15},
 d4a:{l:'Free-space factor (λ / 4πd)² at d = 1.5×10⁹ m',u:'',exp:()=>fsl(D),tol:.03},
 d4b:{l:'Received power at the ground station (P_t = 30 W)',u:'W',exp:()=>P0,tol:.05},
 d5a:{l:'Noise power per hertz, N₀ = kT, for T = 150 K',u:'W/Hz',exp:()=>K*TS,tol:.02},
 d5b:{l:'Maximum data rate R = P_r / (N₀ × 10)',u:'bits/s',exp:()=>R0,tol:.06},
 d5c:{l:'Hours of contact per day needed to downlink 1.4 TB at that rate',u:'hours',exp:()=>BITS/R0/3600,tol:.06},
 d6a:{l:'If outages leave only 2 hours of contact per day, what compression ratio is needed?',u:': 1',exp:()=>BITS/R0/3600/2,tol:.06}
};
const MCQ={
 d1a:{q:'Why does Roman produce so much more data per day than Hubble?',o:[['Its camera has about 300 million pixels and it surveys huge areas fast, taking thousands of large images a day',1,'Right. Wide field plus high resolution equals enormous data volume.'],['It takes color photos',0,'Hubble also uses many filters.'],['It is farther away, so the data is bigger',0,'Distance changes signal strength, not data size.']]},
 d1b:{q:'Roman’s ground stations are in New Mexico, Australia and Japan. Why spread them around the globe?',o:[['As Earth rotates, at least one station can usually see Roman, so data can come down many hours a day',1,'Exactly. One station sees L2 only part of each day.'],['Each country stores a different part of the sky',0,'All data goes to the same science centers.'],['Radio signals cannot cross oceans',0,'Radio from L2 comes down through space, not across oceans.']]},
 d4c:{q:'If Roman were twice as far away, the received power would…',o:[['drop to one quarter',1,'Inverse-square law: the free-space factor has d².'],['halve',0,'The power spreads over an area that grows as d².'],['stay the same, because the dishes focus it',0,'Dishes help, but the spreading still goes as 1/d².']]},
 d6b:{q:'During a long outage, which approach is best for the science?',o:[['Store data onboard, use lossless compression, and downlink the backlog when stations return; drop nothing irreplaceable',1,'Yes. Lossy compression or deleting raw science frames destroys information that cannot be re-collected.'],['Use heavy lossy compression on everything',0,'Lossy compression alters pixel values that precision measurements depend on.'],['Stop observing until contacts resume',0,'Survey time is precious; observe and buffer if storage allows.']]}
};
const TXT={d6c:{q:'Write a one-paragraph contingency plan for losing one of the three ground stations for two weeks. Use your numbers (rate, hours needed, compression) to justify each choice.',min:160}};

function budget(){const f=document.getElementById('bgFig'),ids=['bP','bDt','bDr','bH','bD'];const els=ids.map(i=>document.getElementById(i));
 const draw=()=>{const [pt,dt,dr,h,d]=els.map(e=>+e.value);const p=pr(pt,dt,dr,d*1e9),rate=rmax(p,TS),per=rate*h*3600;const W=f.clientWidth,H=f.clientHeight;const mx=Math.max(per,BITS)*1.15,X=v=>v/mx*(W-48);
 document.getElementById('bPo').textContent=pt+' W';document.getElementById('bDto').textContent=dt.toFixed(1)+' m';document.getElementById('bDro').textContent=dr+' m';document.getElementById('bHo').textContent=h+' h/day';document.getElementById('bDo').textContent=d.toFixed(1)+'×10⁹ m';
 const ok=per>=BITS;f.innerHTML=`<div style="position:absolute;inset:18px 24px;display:grid;gap:10px;align-content:center;color:#e5e5e5;font-size:14px"><div>Needed each day: <b class="mono">1.4 TB</b></div><div style="height:22px;width:${X(BITS)}px;background:#555;border-radius:4px"></div><div>Your link can carry: <b class="mono" style="color:${ok?'#35d48d':'#ff3b42'}">${(per/8e12).toFixed(2)} TB/day</b> at ${R.sci(rate,true)} bits/s</div><div style="height:22px;width:${Math.min(X(per),W-48)}px;background:${ok?'#35d48d':'#ff3b42'};border-radius:4px"></div><div class="mono" style="color:#a3a3a3;font-size:13px">received power ${R.sci(p,true)} W · ${ok?'link closes':'link does not close'}</div></div>`};
 els.forEach(e=>e.oninput=draw);R.observe(f,draw)}
const sl=(id,l,min,max,step,v)=>`<div><label for="${id}">${l} <b id="${id}o"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
const stages=[
{t:'Mission briefing',badge:['Data Wrangler','TB'],items:['d1a','d1b'],body:()=>`<p class="lead">Ground stations from NASA’s Near Space Network in New Mexico, ESA in Australia and JAXA in Japan receive 1.4 terabytes of Roman science data each day. Can a radio link from 1.5 million km away really carry that?</p>
<div class="box idea"><b>Your mission.</b> Build a link budget, the calculation every space mission engineer does: how much power arrives, how much noise competes with it, and how many bits per second that allows.</div>
<p class="why">Dish sizes, transmitter power and noise temperature in this mission are realistic design-exercise values, not Roman’s official specifications.</p>${Q('d1a')}${Q('d1b')}`},
{t:'How much data?',badge:['Bit Counter','bit'],items:['d2a','d2b','d2c','d2d','d2e'],body:()=>`<p class="lead">Start with the requirement. Everything else is designed to meet it.</p>
<div class="box"><b>Worked example.</b> A 4K video stream uses about 25 megabits per second. One hour: 25×10⁶ × 3600 = 9×10¹⁰ bits = 11 GB.</div>${Q('d2a')}${Q('d2b')}${Q('d2c')}${Q('d2d')}${Q('d2e')}`},
{t:'Antenna gain',badge:['Dish Designer','dBi'],items:['d3a','d3b','d3c','d3d'],body:()=>`<p class="lead">A dish antenna concentrates radio energy into a narrow beam, like a flashlight reflector. Its gain says how many times stronger the beam is than an antenna radiating equally in all directions.</p>
<div class="box idea"><b>Dish gain</b><div class="eq">G = η (πD / λ)²</div><p class="why" style="margin:0">D: dish diameter. λ = c / f. η ≈ 0.6 is the efficiency. Engineers quote gain in decibels: 10 log₁₀(G).</p></div>
<div class="box"><b>Design values.</b> Ka-band at 26 GHz. Spacecraft dish 1.7 m. Ground dish 18 m.</div>${Q('d3a')}${Q('d3b')}${Q('d3c')}${Q('d3d')}`},
{t:'The inverse-square law',badge:['Signal Tracer','1/r²'],items:['d4a','d4b','d4c'],body:()=>`<p class="lead">Even a focused beam spreads with distance. Combine the transmitter, both dishes and the spreading into one equation.</p>
<div class="box idea"><b>Friis transmission equation</b><div class="eq">P<sub>r</sub> = P<sub>t</sub> G<sub>t</sub> G<sub>r</sub> ${fr('λ²','(4πd)²')}</div><p class="why" style="margin:0">The (λ/4πd)² factor is the inverse-square law written for antennas.</p></div>
<div class="box note"><b>Checkpoint.</b> Expect a received power around 10⁻¹¹ W: about a hundred-billionth of a watt.</div>${Q('d4a')}${Q('d4b')}${Q('d4c')}`},
{t:'Noise and data rate',badge:['Link Closer','N₀'],items:['d5a','d5b','d5c'],init:budget,body:()=>`<p class="lead">A faint signal is fine as long as it beats the noise. Every receiver picks up thermal noise from its own warmth.</p>
<div class="box idea"><b>Noise and bits.</b> Thermal noise per hertz of bandwidth is N₀ = kT (k = 1.381×10⁻²³ J/K). Reliable decoding needs each bit to carry about 10 times the noise energy (E<sub>b</sub>/N₀ ≈ 10, including margin), so<div class="eq">R<sub>max</sub> = ${fr('P<sub>r</sub>','N₀ · 10')}</div></div>${Q('d5a')}${Q('d5b')}${Q('d5c')}
<h3>Link budget sandbox</h3><p>Change the design and see whether the link “closes” (carries the full day’s data).</p><div class="fig light" id="bgFig" style="min-height:190px;background:#000"></div>
<div class="ctl">${sl('bP','Transmitter',5,100,5,30)}${sl('bDt','Spacecraft dish',.5,3,.1,1.7)}${sl('bDr','Ground dish',5,35,1,18)}${sl('bH','Contact time',1,24,1,8)}${sl('bD','Distance',1,2,.1,1.5)}</div>`},
{t:'Contingency plan',badge:['Flight Controller','★'],items:['d6a','d6b','d6c'],body:()=>`<p class="lead">Stations go down for maintenance, storms and equipment failures. Plan for it.</p>${Q('d6a')}${Q('d6b')}${Q('d6c')}`}
];
R.add({id:'downlink',code:'Link budget',title:'Data downlink',course:'AP Physics 1 + engineering',desc:'Can 1.4 TB a day reach the ground from L2? Build the link budget and a contingency plan.',
 consts:[['c','2.998×10⁸ m/s'],['k','1.381×10⁻²³ J/K'],['f','26 GHz'],['d','1.5×10⁹ m'],['1 TB','10¹² bytes']],stages,NUM,MCQ,TXT,
 summary:()=>S().ok.d5c?`Received power ≈ ${R.sci(P0)} W, max rate ≈ ${R.sci(R0)} bits/s, ${(BITS/R0/3600).toFixed(1)} h of contact needed per day.`:''});
})();
