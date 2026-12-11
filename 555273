(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const AU=1.496e11,RJ=7.149e7,RE=6.371e6;
const con=(A,Rp,a)=>A*(Rp/a)**2/4;
const LD=575e-9/2.4*206265; /* arcsec */
const NUM={
 c2a:{l:'Contrast of a Jupiter twin (A = 0.5, R = 7.149×10⁷ m) at 5.2 AU',u:'',exp:()=>con(.5,RJ,5.2*AU),tol:.03,hint:v=>Math.abs(v/(con(.5,RJ,5.2*AU)*4)-1)<.05?'You left out the factor of 1/4: the planet’s disk catches πR² out of a sphere of area 4πa².':null},
 c2b:{l:'Contrast of an Earth twin (A = 0.3, R = 6.371×10⁶ m) at 1 AU',u:'',exp:()=>con(.3,RE,AU),tol:.03},
 c2c:{l:'Contrast of the Jupiter twin moved in to 2 AU',u:'',exp:()=>con(.5,RJ,2*AU),tol:.03},
 c3a:{l:'Magnitude difference Δm for the Jupiter twin at 5.2 AU',u:'mag',exp:()=>-2.5*Math.log10(con(.5,RJ,5.2*AU)),abs:.06,hint:v=>v<0?'Magnitudes run backward: a dimmer object has a larger magnitude, so Δm should be positive.':null},
 c3b:{l:'Magnitude difference Δm for the Earth twin',u:'mag',exp:()=>-2.5*Math.log10(con(.3,RE,AU)),abs:.06},
 c3c:{l:'How many times dimmer is something 5 magnitudes fainter?',u:'×',exp:()=>100,tol:.01},
 c4a:{l:'Angular separation of the Jupiter twin (5.2 AU) around a star 10 pc away',u:'arcsec',exp:()=>0.52,tol:.02},
 c4b:{l:'λ/D for Roman at 575 nm with a 2.4 m mirror',u:'arcsec',exp:()=>LD,tol:.03,hint:v=>Math.abs(v/(LD/206265)-1)<.05?'That is in radians. Multiply by 206,265 arcsec per radian.':null},
 c4c:{l:'Inner working angle, about 3λ/D',u:'arcsec',exp:()=>3*LD,tol:.03},
 c5b:{l:'A classroom setup reaches a contrast of 2×10⁻³. How many orders of magnitude short of 10⁻⁹ is that?',u:'orders',exp:()=>Math.log10(2e-3/1e-9),abs:.1},
 c6d:{l:'An Earth twin needs about 10⁻¹⁰. By what factor must contrast improve beyond Roman’s 10⁻⁹ goal?',u:'×',exp:()=>10,tol:.01}
};
const MCQ={
 c1a:{q:'A Jupiter-like planet reflects about a billionth of its star’s light. Why can’t a normal telescope just take a longer exposure to see it?',o:[['The star’s glare spreads into a halo far brighter than the planet, so the planet is buried in starlight no matter how long you expose',1,'Right. The problem is contrast, not total brightness. You have to remove the starlight.'],['Exposures longer than a few minutes damage the detector',0,'Long exposures are routine. The issue is what fills them.'],['Planets do not reflect infrared or visible light',0,'Planets reflect starlight; that is how we see Jupiter.']]},
 c1b:{q:'Beta Carinae has no known planets. Why did Roman’s coronagraph point at it in its first images?',o:[['To prove the instrument can suppress a bright star’s light before hunting for planets',1,'Yes. It is a calibration target: a bright, single star tests how dark the coronagraph can make the region around it.'],['To discover a hidden planet',0,'Discovery comes later; first you show the tool works.'],['Because it is the nearest star',0,'Alpha Centauri and many others are closer.']]},
 c4d:{q:'An Earth twin around a star 10 pc away sits 0.1 arcsec from its star at a contrast near 10⁻¹⁰. Can Roman image it?',o:[['No: it is both too close to the star (inside 3λ/D) and too faint (below 10⁻⁹)',1,'Correct on both counts. That is the target for NASA’s future Habitable Worlds Observatory, which Roman’s coronagraph is a stepping stone toward.'],['Yes, it is outside the inner working angle',0,'Compare 0.1″ to your 3λ/D.'],['Only the contrast is a problem',0,'Check the separation too.']]},
 c6a:{q:'Why do the best coronagraphs fly in space instead of on mountaintops?',o:[['Atmospheric turbulence constantly smears starlight into a shifting halo that no mask can cancel cleanly',1,'Right. Ground telescopes use adaptive optics, but space gives a far steadier wavefront.'],['Starlight is brighter above the atmosphere',0,'Slightly, but that does not help contrast.'],['Planets are only visible in space',0,'Giant planets have been imaged from the ground, just not at 10⁻⁹ contrast.']]},
 c6b:{q:'Roman’s coronagraph includes two deformable mirrors with thousands of tiny actuators. What are they for?',o:[['Reshaping the light’s wavefront to cancel leftover starlight and dig a “dark hole” where planets can show',1,'Yes. Tiny imperfections in the optics scatter starlight; the deformable mirrors correct them actively.'],['Zooming in on the planet',0,'Magnification does not change contrast.'],['Steering the whole telescope',0,'Reaction wheels do that.']]}
};
const TXT={
 c5a:{q:'Describe your bench setup and results: the mask, the distances, your “star” and “planet” light-meter readings with and without the mask, and the contrast you reached.',min:120},
 c6c:{q:'Roman’s coronagraph is a technology demonstration for imaging Earth-like planets in the future. Using your numbers, explain how far the technology must still go and which of your bench-lab limitations also limit real coronagraphs.',min:140}
};

function sim(){const cv=document.getElementById('coCv'),tg=document.getElementById('coOn');
 const draw=R.canvas(cv,(ctx,W,H)=>{const on=tg.checked;const img=ctx.createImageData(Math.ceil(W),Math.ceil(H));const cx=W/2,cy=H/2,sc=Math.min(W,H)/2,px=cx+sc*.42,py=cy-sc*.18;
  for(let y=0;y<img.height;y++)for(let x=0;x<img.width;x++){const r=Math.hypot(x-cx,y-cy)/sc;let st=Math.exp(-(r*r)/.0006)+1.4e-3/(1+(r/.03)**3)+2e-6;
   const sp=(Math.abs(Math.sin(Math.atan2(y-cy,x-cx)*6))<.02?3e-4/(1+r*30):0);st+=sp;if(on)st*=r<.07?1e-5:2.5e-4;
   const pl=1.6e-6*Math.exp(-((x-px)**2+(y-py)**2)/(sc*sc*.0006));const v=st+pl;const L=Math.max(0,Math.min(1,(Math.log10(v)+6.6)/6.6));
   const i=(y*img.width+x)*4;img.data[i]=255*Math.min(1,L*1.25);img.data[i+1]=255*L*L;img.data[i+2]=255*L**3;img.data[i+3]=255}
  ctx.putImageData(img,0,0);ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText(on?'Coronagraph ON: starlight suppressed, planet revealed':'Coronagraph OFF: planet lost in the glare',14,22);
  if(on){ctx.strokeStyle='#ff3b42';ctx.beginPath();ctx.arc(px,py,14,0,7);ctx.stroke();ctx.fillStyle='#ff8a8a';ctx.fillText('planet',px+18,py+4)}});
 tg.onchange=()=>draw()}
function map(){const f=document.getElementById('mapFig'),ids=['aA','aR','aa','ad'];const els=ids.map(i=>document.getElementById(i));
 const draw=()=>{const W=f.clientWidth,H=f.clientHeight,mL=60,mR=16,mT=16,mB=44;const lx0=-1.7,lx1=.6,ly0=-11,ly1=-6;const X=t=>mL+(Math.log10(t)-lx0)/(lx1-lx0)*(W-mL-mR),Y=c=>mT+(ly1-Math.log10(c))/(ly1-ly0)*(H-mT-mB);
 const [A,Rj,a,d]=els.map(e=>+e.value);const C=con(A,Rj*RJ,a*AU),th=a/d;
 const out=document.getElementById('mapRead');document.getElementById('aAo').textContent=A.toFixed(2);document.getElementById('aRo').textContent=Rj.toFixed(2)+' R♃';document.getElementById('aao').textContent=a.toFixed(1)+' AU';document.getElementById('ado').textContent=d.toFixed(0)+' pc';
 const ok=C>=1e-9&&th>=3*LD;out.innerHTML=`Contrast ${R.sci(C)} · separation ${th.toFixed(3)}″ · <b style="color:${ok?'var(--ok)':'var(--red)'}">${ok?'Detectable by Roman':'Not detectable'}</b>`;
 const pts=[['Jupiter @ 10 pc',.52,con(.5,RJ,5.2*AU)],['Earth @ 10 pc',.1,con(.3,RE,AU)],['Neptune @ 10 pc',3.0,con(.4,2.476e7,30*AU)],['Hot Jupiter',.005,con(.1,RJ,.05*AU)]];
 let ax='';for(const t of[.03,.1,.3,1,3])ax+=`<text x="${X(t)}" y="${H-mB+18}" text-anchor="middle" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${t}″</text>`;for(let e=-11;e<=-6;e++)ax+=`<text x="${mL-8}" y="${Y(10**e)+4}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">10^${e}</text><line x1="${mL}" x2="${W-mR}" y1="${Y(10**e)}" y2="${Y(10**e)}" stroke="#222"/>`;
 f.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><rect x="${X(3*LD)}" y="${mT}" width="${W-mR-X(3*LD)}" height="${Y(1e-9)-mT}" fill="#35d48d" fill-opacity=".12"/><line x1="${X(3*LD)}" x2="${X(3*LD)}" y1="${mT}" y2="${H-mB}" stroke="#35d48d" stroke-dasharray="4 4"/><line x1="${mL}" x2="${W-mR}" y1="${Y(1e-9)}" y2="${Y(1e-9)}" stroke="#35d48d" stroke-dasharray="4 4"/>${ax}<text x="${W-mR-6}" y="${mT+16}" text-anchor="end" font-size="12" fill="#35d48d" font-family="Inter,sans-serif">Roman can see here</text>
 ${pts.map(p=>`<circle cx="${X(Math.min(3.9,Math.max(.021,p[1])))}" cy="${Y(Math.max(1.05e-11,p[2]))}" r="5" fill="#fff"/><text x="${X(Math.min(3.9,Math.max(.021,p[1])))+(p[1]>1?-8:8)}" y="${Y(Math.max(1.05e-11,p[2]))-8}" text-anchor="${p[1]>1?'end':'start'}" font-size="12" fill="#e5e5e5" font-family="Inter,sans-serif">${p[0]}</text>`).join('')}
 <circle cx="${X(Math.min(3.9,Math.max(.02,th)))}" cy="${Y(Math.min(1e-6,Math.max(1e-11,C)))}" r="8" fill="#ff3b42" stroke="#fff" stroke-width="2"/><text x="${W-mR}" y="${H-6}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">angular separation from star (arcsec, log)</text><text x="${mL}" y="${mT-4}" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">planet / star brightness (log)</text></svg>`};
 els.forEach(e=>e.oninput=draw);R.observe(f,draw)}

const sl=(id,l,min,max,step,v)=>`<div><label for="${id}">${l} <b id="${id}o"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${v}"></div>`;
const stages=[
{t:'Mission briefing',badge:['Glare Hunter','β'],items:['c1a','c1b'],init:sim,body:()=>`<p class="lead">In its first images, Roman pointed its coronagraph at the bright star Beta Carinae and erased most of its light, leaving a dark region around it. Astronomers expect this instrument to directly image planets roughly a billion times dimmer than their stars.</p>
<div class="fig" style="min-height:300px"><canvas id="coCv"></canvas></div><label class="row" style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" id="coOn" style="width:22px;height:22px"> Turn the coronagraph on</label>
<p class="why">Illustration with a logarithmic brightness stretch, not real data.</p>
<div class="box idea"><b>Your mission.</b> Calculate how faint real planets are, find which ones Roman can image, build a classroom coronagraph, and measure how far real technology must still go to photograph another Earth.</div>${Q('c1a')}${Q('c1b')}`},
{t:'How bright is a planet?',badge:['Albedo Analyst','A'],items:['c2a','c2b','c2c'],body:()=>`<p class="lead">A planet shines only by reflected starlight. Work out what fraction of the star’s light comes back to us.</p>
<h3>Worked derivation</h3><ol class="work"><li><div class="eq">fraction caught = ${fr('πR²','4πa²')} = ${fr('R²','4a²')}</div><p class="why">The star’s light spreads over a sphere of radius a (the orbit). The planet’s disk, area πR², catches a small piece.</p></li>
<li><div class="eq">C ≈ A ${fr('R²','4a²')}</div><p class="why">The planet reflects a fraction A (its albedo) of what it catches. C is the contrast: planet brightness over star brightness. Viewing angle changes this by a factor of order one; we ignore that here.</p></li></ol>
<div class="box"><b>Worked example.</b> Neptune (A = 0.4, R = 2.48×10⁷ m) at 30 AU: C = 0.4 × (2.48×10⁷)² / (4 × (4.49×10¹²)²) = 3.0×10⁻¹².</div>
<div class="box note"><b>Checkpoint.</b> Convert AU to meters (1 AU = 1.496×10¹¹ m). Your answers should be between 10⁻¹¹ and 10⁻⁸.</div>${Q('c2a')}${Q('c2b')}${Q('c2c')}`},
{t:'Magnitudes',badge:['Magnitude Master','Δm'],items:['c3a','c3b','c3c'],body:()=>`<p class="lead">Astronomers express huge brightness ratios as magnitudes, a logarithmic scale that runs backward: bigger numbers are fainter.</p>
<div class="box idea"><b>Magnitude difference.</b><div class="eq">Δm = −2.5 log₁₀(C)</div><p class="why" style="margin:0">A contrast of 10⁻² is Δm = 5. Every 5 magnitudes is a factor of 100 in brightness.</p></div>${Q('c3a')}${Q('c3b')}${Q('c3c')}`},
{t:'Which planets can Roman see?',badge:['Target Selector','θ'],items:['c4a','c4b','c4c','c4d'],init:map,body:()=>`<p class="lead">Brightness is half the problem. The planet must also sit far enough from its star on the sky that the mask doesn’t cover it.</p>
<div class="box idea"><b>Angular separation.</b> With the orbit a in AU and the distance d in parsecs, the separation in arcseconds is simply <span class="mono">θ = a / d</span> (that is how the parsec is defined).<br><br><b>The diffraction limit.</b> No telescope can separate features closer than about λ/D radians, where λ is the wavelength and D the mirror diameter. A coronagraph’s mask blocks everything inside roughly 3λ/D, its <i>inner working angle</i>.</div>
${Q('c4a')}${Q('c4b')}${Q('c4c')}
<h3>Detection map</h3><p>Build a planet and see where it lands. Roman can image planets in the green region: brighter than 10⁻⁹ and outside 3λ/D.</p>
<div class="fig" id="mapFig" style="min-height:340px"></div><div class="ctl">${sl('aA','Albedo',.05,.9,.05,.5)}${sl('aR','Radius',.1,1.5,.05,1)}${sl('aa','Orbit',.5,30,.1,5.2)}${sl('ad','Distance',2,30,1,10)}</div><p class="read" id="mapRead"></p>${Q('c4d')}`},
{t:'Bench coronagraph',badge:['Mask Maker','⊘'],items:['c5a','c5b'],body:()=>`<p class="lead">Build a coronagraph on your lab bench and measure the contrast it reaches.</p>
<ol class="work"><li><b>Star and planet.</b> A bright LED or phone flashlight is the star. A dim LED (or the same LED behind several layers of tissue) about 3 cm to its side is the planet.</li><li><b>Detector.</b> Set a phone light-meter app 2–3 m away. Record the reading for the star alone and the planet alone (cover the other each time).</li><li><b>Mask.</b> Print or 3D-print a small opaque disk on a clear sheet or thin rod. Place it in front of the star so it blocks the star but not the planet. Record the reading with the mask in place and the planet covered: that is the leftover starlight.</li><li><b>Contrast reached</b> = leftover starlight / unmasked star. Try smaller and larger disks and different distances.</li></ol>
<div class="box note"><b>Safety.</b> Never look directly into a bright LED or laser.</div>${Q('c5a')}${Q('c5b')}`},
{t:'The road to another Earth',badge:['Dark Hole Digger','HWO'],items:['c6a','c6b','c6d','c6c'],body:()=>`<p class="lead">Your bench reached perhaps 10⁻² or 10⁻³. Roman aims for 10⁻⁹. An Earth twin needs 10⁻¹⁰. Here is what closes that gap.</p>${Q('c6a')}${Q('c6b')}${Q('c6d')}${Q('c6c')}`}
];
R.add({id:'coro',code:'Coronagraph',title:'Block a star',course:'AP Physics 1 + capstone build',desc:'Compute planet-to-star contrast, map which planets Roman can image, and build a bench coronagraph.',
 consts:[['1 AU','1.496×10¹¹ m'],['R♃','7.149×10⁷ m'],['R⊕','6.371×10⁶ m'],['1 rad','206,265 arcsec'],['λ','575 nm'],['D','2.4 m']],stages,NUM,MCQ,TXT,
 summary:()=>S().ok.c2a?`Jupiter twin contrast ≈ ${R.sci(con(.5,RJ,5.2*AU))}, Earth twin ≈ ${R.sci(con(.3,RE,AU))}; Roman inner working angle ≈ ${(3*LD).toFixed(2)}″.`:''});
})();
