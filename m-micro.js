(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const G=6.674e-11,C=2.998e8,MS=1.989e30,KPC=3.086e19,AU=1.496e11;
const M=.5*MS,DL=4*KPC,DS=8*KPC;
const K4=4*G*M/C**2,TH=Math.sqrt(K4*(DS-DL)/(DL*DS)),RE=TH*DL,TE=RE/2e5/86400;
const qJ=1.898e27/M,qE=5.972e24/M;
const A=u=>(u*u+2)/(u*Math.sqrt(u*u+4));
/* simulated event */
const T={tE:20,u0:.15,t0:0,tp:6,w:.44,amp:.30};
const model=(t,u0,t0,tE)=>A(Math.sqrt(u0*u0+((t-t0)/tE)**2));
const bump=t=>1+T.amp*Math.exp(-(((t-T.tp)/T.w)**4));
const DATA=(()=>{const r=R.rng(42),out=[];for(let t=-40;t<=40.001;t+=0.1){const m=model(t,T.u0,T.t0,T.tE)*bump(t);out.push([t,m*(1+.012*R.gauss(r))])}return out})();
const fit=()=>S().data.mlfit||{u0:.5,t0:-4,tE:35};
const DUR=2*T.w*Math.pow(Math.log(2),.25)*1.06;

const NUM={
 m2a:{l:'4GM/c² for a lens star of 0.5 M☉',u:'m',exp:()=>K4,tol:.02},
 m2b:{l:'Einstein angle θ_E',u:'rad',exp:()=>TH,tol:.02,hint:v=>Math.abs(v/TH**2-1)<.05?'Take the square root at the end.':null},
 m2c:{l:'θ_E in milliarcseconds (1 rad = 2.063×10⁸ mas)',u:'mas',exp:()=>TH*206265e3,tol:.02},
 m2d:{l:'Einstein radius R_E = θ_E × D_L, in AU',u:'AU',exp:()=>RE/AU,tol:.02},
 m3a:{l:'Event timescale t_E = R_E / v for v = 200 km/s',u:'days',exp:()=>TE,tol:.02},
 m3b:{l:'Planet signal duration for a Jupiter-mass planet (q = M♃ / 0.5 M☉)',u:'days',exp:()=>TE*Math.sqrt(qJ),tol:.03},
 m3c:{l:'Planet signal duration for an Earth-mass planet',u:'hours',exp:()=>TE*Math.sqrt(qE)*24,tol:.03},
 m3d:{l:'How many 15-minute observations fall inside that Earth-mass signal?',u:'',exp:()=>TE*Math.sqrt(qE)*24*4,abs:.4},
 m4a:{l:'Peak magnification A when u₀ = 0.10',u:'×',exp:()=>A(.1),tol:.01},
 m4b:{l:'Magnification at u = 1 (the lens is exactly one Einstein radius away)',u:'×',exp:()=>A(1),tol:.01},
 m5a:{l:'Duration of the planet signal you measured in the residuals',u:'days',exp:()=>DUR,tol:.25},
 m5b:{l:'Mass ratio q = (t_p / t_E)² using your fitted t_E',u:'',exp:()=>(DUR/fit().tE)**2,tol:.5},
 m5c:{l:'Planet mass if the lens star is 0.5 M☉, in Jupiter masses (1 M☉ = 1048 M♃)',u:'M♃',exp:()=>(DUR/T.tE)**2*.5*1048,tol:.45}
};
const MCQ={
 m1a:{q:'In gravitational microlensing, what makes the background star brighten?',o:[['A foreground star’s gravity bends the background star’s light toward us, acting like a lens',1,'Right. General relativity: mass bends light. The lens star itself does not need to shine at all.'],['The foreground star reflects the background star’s light',0,'Stars do not reflect much light. This is about bent paths, not reflection.'],['The two stars collide',0,'They are thousands of light-years apart along the line of sight; they only line up on the sky.'],['Dust between the stars clears away',0,'Dust would dim, not brighten, and would not produce the symmetric curve you will see.']]},
 m1b:{q:'Why will Roman return to the same patch of the galactic bulge thousands of times?',o:[['Alignments are rare and brief, so you must watch hundreds of millions of stars constantly to catch them',1,'Exactly. The chance that a given star is being lensed right now is about one in a million.'],['The stars in the bulge move too fast to see in one image',0,'They move, but slowly on the sky. The reason is rarity and timing.'],['To build a deeper image by stacking',0,'Stacking helps, but the survey’s purpose is catching events as they happen.']]},
 m3e:{q:'Ground-based surveys have found many microlensing planets but very few Earth-mass ones. Why is Roman better?',o:[['Roman watches continuously every ~15 minutes with no weather, daylight or atmosphere, so hour-long signals are not missed',1,'Yes. Your numbers show an Earth-mass signal lasts only about 1.5 hours.'],['Roman uses a different kind of gravity',0,'Same gravity; better coverage.'],['Earth-mass planets do not exist around bulge stars',0,'They almost certainly do; that is what Roman will measure.']]},
 m6a:{q:'Transits and wobble (radial-velocity) surveys mostly find planets close to their stars. What can microlensing find that they miss?',o:[['Cold planets far from their stars, and even free-floating planets with no star at all',1,'Right. Microlensing needs mass, not light or a short orbit, so it reaches the outer regions and rogue planets.'],['Planets in the habitable zone of the Sun',0,'Microlensing targets distant stars in the galaxy, not our solar system.'],['Planetary atmospheres',0,'That takes spectroscopy of a transiting or directly imaged planet.']]}
};
const TXT={m6b:{q:'Write a short summary of your event: your fitted t_E and u₀, the planet signal you found, your planet mass, and the biggest uncertainty in that mass (hint: you assumed the lens star’s mass).',min:140}};
const ACT={m5fit:{l:'When the white model curve runs through the data, check your fit.',btn:'Check fit',show:()=>{const f=fit();return `t_E = ${f.tE.toFixed(1)} d, u₀ = ${f.u0.toFixed(3)}, t₀ = ${f.t0.toFixed(2)} d`},
 run:()=>{const f=fit();const e=[];if(Math.abs(f.tE-T.tE)/T.tE>.08)e.push('t_E (width)');if(Math.abs(f.u0-T.u0)>.03)e.push('u₀ (peak height)');if(Math.abs(f.t0-T.t0)>.4)e.push('t₀ (peak time)');
  return e.length?{ok:0,msg:'Not yet. Adjust '+e.join(', ')+'. Watch the χ² value: smaller is better.'}:{ok:1,msg:'Good fit. Now look at the residuals panel for anything the single-lens model misses.'}}}};

function explorer(){const cv=document.getElementById('lcCv'),sl=document.getElementById('uSl');
 const draw=R.canvas(cv,(ctx,W,H)=>{const u0=+sl.value,mL=46,mB=34,mT=14,mR=14,tmax=2.5,Amax=12;const X=t=>mL+(t+tmax)/(2*tmax)*(W-mL-mR),Y=a=>mT+(1-(Math.log10(a)/Math.log10(Amax)))*(H-mT-mB);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#222';ctx.fillStyle='#a3a3a3';ctx.font='12px "JetBrains Mono",monospace';for(const a of[1,2,5,10]){ctx.beginPath();ctx.moveTo(mL,Y(a));ctx.lineTo(W-mR,Y(a));ctx.stroke();ctx.fillText(a+'×',8,Y(a)+4)}
  for(let t=-2;t<=2;t++)ctx.fillText(t+' t_E',X(t)-14,H-10);
  ctx.strokeStyle='#ff3b42';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=300;i++){const t=-tmax+2*tmax*i/300,a=Math.min(Amax,model(t,u0,0,1));i?ctx.lineTo(X(t),Y(a)):ctx.moveTo(X(t),Y(a))}ctx.stroke();ctx.lineWidth=1;
  document.getElementById('uOut').textContent=u0.toFixed(2);document.getElementById('uRead').textContent=`Peak magnification A(u₀) = ${A(u0).toFixed(2)}×`});
 sl.oninput=()=>draw()}
function fitter(){const cv=document.getElementById('fitCv'),rv=document.getElementById('resCv'),ids=['fu','ft','fe'];const els=ids.map(i=>document.getElementById(i));const f=fit();els[0].value=f.u0;els[1].value=f.t0;els[2].value=f.tE;
 const chi=()=>{const p=fit();let s=0;for(const [t,d] of DATA){const m=model(t,p.u0,p.t0,p.tE);s+=((d-m)/(.012*m))**2}return s/(DATA.length-3)};
 const drawFit=R.canvas(cv,(ctx,W,H)=>{const p=fit(),mL=46,mB=30,mT=14,mR=14,t0=-40,t1=40,Amax=8;const X=t=>mL+(t-t0)/(t1-t0)*(W-mL-mR),Y=a=>mT+(1-Math.log10(a)/Math.log10(Amax))*(H-mT-mB);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.font='12px "JetBrains Mono",monospace';ctx.strokeStyle='#222';ctx.fillStyle='#a3a3a3';for(const a of[1,2,4,8]){ctx.beginPath();ctx.moveTo(mL,Y(a));ctx.lineTo(W-mR,Y(a));ctx.stroke();ctx.fillText(a+'×',8,Y(a)+4)}for(let t=-40;t<=40;t+=20)ctx.fillText(t+' d',X(t)-12,H-8);
  ctx.fillStyle='#ff3b42';for(const [t,d] of DATA)ctx.fillRect(X(t)-1,Y(d)-1,2,2);
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=400;i++){const t=t0+(t1-t0)*i/400,a=model(t,p.u0,p.t0,p.tE);i?ctx.lineTo(X(t),Y(Math.min(Amax,a))):ctx.moveTo(X(t),Y(Math.min(Amax,a)))}ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText('χ²/dof = '+chi().toFixed(2),W-mR-120,mT+14)});
 const drawRes=R.canvas(rv,(ctx,W,H)=>{const p=fit(),mL=46,mB=30,mT=12,mR=14,t0=2,t1=10,r0=-.15,r1=.4;const X=t=>mL+(t-t0)/(t1-t0)*(W-mL-mR),Y=v=>mT+(r1-v)/(r1-r0)*(H-mT-mB);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.font='12px "JetBrains Mono",monospace';ctx.fillStyle='#a3a3a3';
  for(let t=t0;t<=t1+1e-9;t+=.25){ctx.strokeStyle=Math.abs(t-Math.round(t))<1e-6?'#333':'#181818';ctx.beginPath();ctx.moveTo(X(t),mT);ctx.lineTo(X(t),H-mB);ctx.stroke();if(Math.abs(t-Math.round(t))<1e-6)ctx.fillText(t+' d',X(t)-10,H-8)}
  ctx.strokeStyle='#555';ctx.beginPath();ctx.moveTo(mL,Y(0));ctx.lineTo(W-mR,Y(0));ctx.stroke();ctx.fillText('0%',10,Y(0)+4);ctx.fillText('+30%',4,Y(.3)+4);
  ctx.fillStyle='#ff3b42';for(const [t,d] of DATA){if(t<t0||t>t1)continue;const v=d/model(t,p.u0,p.t0,p.tE)-1;ctx.fillRect(X(t)-2,Y(Math.max(r0,Math.min(r1,v)))-2,4,4)}
  ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText('Residuals: data ÷ model − 1 (zoomed to days 2–10, gridlines every 0.25 d)',mL,mT+12)});
 const upd=init=>{const p={u0:+els[0].value,t0:+els[1].value,tE:+els[2].value};S().data.mlfit=p;document.getElementById('fuo').textContent=p.u0.toFixed(3);document.getElementById('fto').textContent=p.t0.toFixed(2)+' d';document.getElementById('feo').textContent=p.tE.toFixed(1)+' d';if(init!==true){R.invalidate(['m5fit'],'Your fit changed. Check it again.');R.persist()}drawFit();drawRes()};
 els.forEach(e=>e.oninput=upd);upd(true)}

const sl=(id,l,min,max,step)=>`<div><label for="${id}">${l} <b id="${id}o"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}"></div>`;
const stages=[
{t:'Mission briefing',badge:['Lens Spotter','μ'],items:['m1a','m1b'],body:()=>`<p class="lead">Roman’s first images include a mosaic of the Milky Way’s crowded center with about 300 million stars. Its first major survey will return to this region thousands of times, hunting for stars that briefly brighten as another star drifts in front of them.</p>
<div class="box idea"><b>Gravitational microlensing.</b> Mass bends light. When a foreground “lens” star lines up almost perfectly with a background “source” star, the lens focuses extra light toward us and the source brightens for days or weeks, then fades in a symmetric curve. If the lens star has a planet, the planet adds its own brief blip.</div>
<p>NASA expects Roman to find close to 100,000 new exoplanets overall. In this mission you will calculate the size and duration of lensing events, then fit a light curve and pull out a planet’s mass.</p>${Q('m1a')}${Q('m1b')}`},
{t:'The Einstein radius',badge:['Ring Sizer','θE'],items:['m2a','m2b','m2c','m2d'],body:()=>`<p class="lead">Perfect alignment would turn the source into a ring around the lens: an Einstein ring. Its angular size sets everything else.</p>
<div class="box idea"><b>Einstein angle</b> (from general relativity; you will use it, not derive it):<div class="eq">θ<sub>E</sub> = √( ${fr('4GM','c²')} · ${fr('D<sub>S</sub> − D<sub>L</sub>','D<sub>L</sub> D<sub>S</sub>')} )</div><p class="why" style="margin:0">M: lens mass. D<sub>L</sub>, D<sub>S</sub>: distances to the lens and the source.</p></div>
<div class="box"><b>Typical event.</b> A 0.5 M☉ lens star halfway to the bulge: D<sub>L</sub> = 4 kpc, D<sub>S</sub> = 8 kpc (1 kpc = 3.086×10¹⁹ m).</div>
<div class="box note"><b>Checkpoint.</b> 4GM/c² is a few kilometers (twice the Sun-mass black hole radius). θ<sub>E</sub> is about a thousandth of an arcsecond: far too small to see the ring, which is why it is “micro”lensing.</div>${Q('m2a')}${Q('m2b')}${Q('m2c')}${Q('m2d')}`},
{t:'How long do events last?',badge:['Timekeeper','tE'],items:['m3a','m3b','m3c','m3d','m3e'],body:()=>`<p class="lead">The lens and source drift relative to each other at about 200 km/s. The event lasts roughly the time to cross one Einstein radius.</p>
<div class="box idea"><b>Timescales.</b><div class="eq">t<sub>E</sub> = R<sub>E</sub> / v</div>A planet of mass ratio q = m<sub>planet</sub>/M<sub>star</sub> has its own Einstein radius, √q times smaller, so its blip lasts<div class="eq">t<sub>p</sub> ≈ t<sub>E</sub> √q</div></div>
<div class="box note"><b>Checkpoint.</b> Stellar events last weeks. Planet blips last hours to a day.</div>${Q('m3a')}${Q('m3b')}${Q('m3c')}${Q('m3d')}${Q('m3e')}`},
{t:'The light-curve model',badge:['Curve Modeler','A(u)'],items:['m4a','m4b'],init:explorer,body:()=>`<p class="lead">For a single lens, the brightening follows an exact formula published by Bohdan Paczyński in 1986.</p>
<div class="box idea"><b>Magnification</b>, where u is the lens–source separation in Einstein radii:<div class="eq">A(u) = ${fr('u² + 2','u √(u² + 4)')}</div><div class="eq">u(t) = √( u₀² + ((t − t₀)/t<sub>E</sub>)² )</div><p class="why" style="margin:0">u₀: closest approach. t₀: time of peak. t<sub>E</sub>: Einstein timescale.</p></div>
<div class="fig" style="min-height:260px"><canvas id="lcCv"></canvas></div><div class="ctl"><div><label for="uSl">Closest approach u₀ <b id="uOut"></b></label><input type="range" id="uSl" min="0.02" max="1.5" step="0.01" value="0.3"></div><div class="read" id="uRead"></div></div>${Q('m4a')}${Q('m4b')}`},
{t:'Fit an event',badge:['Planet Finder','q'],items:['m5fit','m5a','m5b','m5c'],init:fitter,body:()=>`<p class="lead">Here is an 80-day light curve sampled every 0.1 day. Fit the single-lens model, then hunt for what it misses.</p>
<p class="why">Simulated event in the style of real bulge surveys, with 1.2% noise. The lens star is 0.5 M☉.</p>
<div class="fig" style="min-height:280px"><canvas id="fitCv"></canvas></div>
<div class="ctl">${sl('fu','u₀',.05,1,.005)}${sl('ft','t₀',-8,8,.05)}${sl('fe','t_E',5,60,.1)}</div>
<ol class="work"><li>Set t₀ so the model peaks with the data.</li><li>Lower u₀ until the peak heights match.</li><li>Adjust t_E until the wings match. Watch χ²/dof fall toward about 1.</li></ol>
${Q('m5fit')}<div class="fig" style="min-height:220px"><canvas id="resCv"></canvas></div>
<p>With a good fit, the residuals sit near zero except for one feature. Measure its full duration from the gridlines.</p>${Q('m5a')}${Q('m5b')}${Q('m5c')}`},
{t:'Debrief',badge:['Microlenser','★'],items:['m6a','m6b'],body:()=>`<p class="lead">You found a planet using nothing but a star’s changing brightness and Einstein’s gravity.</p>${Q('m6a')}${Q('m6b')}`}
];
R.add({id:'micro',code:'Microlensing',title:'Planets by lensing',course:'AP Physics 1 extension',desc:'Size and time a lensing event, fit a light curve, and weigh a planet Roman could find in the bulge.',
 consts:[['G','6.674×10⁻¹¹ N·m²/kg²'],['c','2.998×10⁸ m/s'],['M☉','1.989×10³⁰ kg'],['1 kpc','3.086×10¹⁹ m'],['1 AU','1.496×10¹¹ m'],['1 rad','2.063×10⁸ mas']],stages,NUM,MCQ,TXT,ACT,
 summary:()=>S().ok.m5c?`Fit t_E = ${fit().tE.toFixed(1)} d, u₀ = ${fit().u0.toFixed(3)}; planet mass ≈ ${(+R.parseNum(S().ans.m5c)).toPrecision(2)} M♃.`:''});
})();
