(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const G=6.674e-11,MS=1.989e30,ME=5.972e24,AU=1.496e11,YR=3.156e7,RL=1.5e9;
const w=2*Math.PI/YR;
const aSun=r=>G*MS/(AU+r)**2,aEar=r=>G*ME/r**2,aReq=r=>w*w*(AU+r);
const rHill=AU*Math.cbrt(ME/(3*MS));
const EXACT=1.5014e9;

const NUM={
 l2c:{l:'Orbital period of an object circling the Sun alone at 1.01 AU',u:'days',exp:()=>365.25*1.01**1.5,tol:.002,hint:v=>Math.abs(v-365.25*1.01)<1?'Kepler’s third law: T² ∝ r³, so T ∝ r^1.5, not r.':null},
 l2e:{l:'Angular speed ω of Earth (and L2) around the Sun',u:'rad/s',exp:()=>w,tol:.01},
 l2f:{l:'Sun’s gravitational acceleration at L2, distance R + r from the Sun',u:'m/s²',exp:()=>aSun(RL),tol:.01},
 l2g:{l:'Earth’s gravitational acceleration at L2, distance r from Earth',u:'m/s²',exp:()=>aEar(RL),tol:.01},
 l2h:{l:'Centripetal acceleration needed to circle the Sun once a year at R + r',u:'m/s²',exp:()=>aReq(RL),tol:.01},
 l2n:{l:'Distance from Earth to L2 using r ≈ R (M⊕ / 3M☉)^(1/3)',u:'m',exp:()=>rHill,tol:.01,hint:v=>Math.abs(v/(AU*Math.cbrt(ME/MS))-1)<.02?'You left out the 3 inside the cube root.':null},
 l2o:{l:'That distance in miles (1 mile = 1609 m)',u:'miles',exp:()=>rHill/1609.34,tol:.01},
 l2p:{l:'That distance in units of the Earth–Moon distance (3.844×10⁸ m)',u:'×',exp:()=>rHill/3.844e8,tol:.02},
 l2r:{l:'One-way light (radio) travel time from L2 to Earth',u:'s',exp:()=>rHill/2.998e8,tol:.02},
 l2t:{l:'Angular diameter of Earth seen from L2',u:'degrees',exp:()=>2*Math.atan(6.371e6/rHill)*180/Math.PI,tol:.02,hint:v=>Math.abs(v/(Math.atan(6.371e6/rHill)*180/Math.PI)-1)<.03?'That is the angular radius. Double it for the diameter.':Math.abs(v/(2*Math.atan(6.371e6/rHill))-1)<.03?'That answer is in radians. Convert to degrees.':null},
 l2u:{l:'Angular diameter of the Sun seen from L2',u:'degrees',exp:()=>2*Math.atan(6.957e8/(AU+rHill))*180/Math.PI,tol:.02},
 l2x:{l:'Percent difference between your approximation and the exact value 1.5014×10⁹ m',u:'%',exp:()=>(EXACT-rHill)/EXACT*100,abs:.08,signless:1}
};
const MCQ={
 l2a:{q:'Hubble orbits 540 km above Earth. Why park Roman about 1.5 million km away instead?',o:[['Far from Earth’s heat and glare, Roman can stay cold and stable and see most of the sky without Earth blocking it every 90 minutes',1,'Right. An infrared telescope needs a steady, cold environment and long uninterrupted views.'],['Farther away means closer to the galaxies it studies',0,'1.5 million km is nothing compared with 800 million light-years.'],['Earth’s gravity would crush a telescope that size',0,'Hubble is about the same size and orbits fine.'],['L2 has no gravity, so no fuel is needed',0,'There is plenty of gravity at L2; the forces just combine in a special way. That is what you will show.']]},
 l2b:{q:'What makes L2 special?',o:[['An object there circles the Sun in exactly one year, keeping pace with Earth even though it is farther out',1,'Yes. Normally a wider orbit takes longer; at L2 Earth’s extra pull speeds it up just enough.'],['Gravity from the Sun and Earth cancel to zero there',0,'At L2 the Sun and Earth pull the same direction. They add.'],['It is the point where Earth’s shadow ends',0,'Earth’s shadow is related, but that is not what defines L2.']]},
 l2d:{q:'So an object at 1.01 AU orbiting the Sun alone would take about 5 days longer than Earth each year. What does it need to keep pace with Earth?',o:[['A stronger inward pull than the Sun alone provides',1,'Right. Earth sits on the same line, pulling in the same direction. At just the right distance, Sun + Earth supply exactly the centripetal force for a one-year orbit.'],['A weaker inward pull',0,'A weaker pull would let it drift outward and slow down even more.'],['A push along its direction of motion from a thruster, forever',0,'That would cost enormous fuel. L2 works for (almost) free.']]},
 l2i:{q:'Compare your three accelerations. What do you find?',o:[['Sun + Earth together equal the required centripetal acceleration (to within about 0.1%)',1,'That is the definition of L2: gravity provides exactly the centripetal acceleration for a one-year orbit.'],['The Sun alone equals the required acceleration',0,'Add them up: the Sun alone falls about 3% short.'],['Earth’s pull is larger than the Sun’s',0,'Earth’s pull is about 30 times weaker, but it is the 3% that matters.']]},
 l2j:{q:'Step 1. Write the balance with ω² = GM☉/R³ (Earth’s own orbit). Which equation describes L2?',o:[['GM☉/(R+r)² + GM⊕/r² = (GM☉/R³)(R+r)',1,'Yes: the two pulls on the left, the required centripetal acceleration on the right.'],['GM☉/(R+r)² − GM⊕/r² = (GM☉/R³)(R+r)',0,'At L2 both bodies are on the same side, so the pulls add.'],['GM⊕/r² = (GM☉/R³)(R+r)',0,'The Sun still pulls on Roman.']]},
 l2k:{q:'Step 2. Because r ≪ R, use the approximation (1 + x)⁻² ≈ 1 − 2x with x = r/R. Then GM☉/(R+r)² ≈ ?',o:[['(GM☉/R²)(1 − 2r/R)',1,'Correct. This is the binomial (first-order Taylor) approximation.'],['(GM☉/R²)(1 + 2r/R)',0,'A larger distance means a weaker pull, so the correction is negative.'],['GM☉/R²',0,'Close, but that drops the r-dependence we need.']]},
 l2l:{q:'Step 3. Substitute, expand the right side to (GM☉/R²)(1 + r/R), and cancel GM☉/R². What remains?',o:[['GM⊕/r² = 3GM☉ r / R³',1,'Right: the −2r/R on the left and +r/R on the right combine to 3r/R.'],['GM⊕/r² = GM☉ r / R³',0,'Count the terms: −2r/R moved across joins +r/R.'],['GM⊕/r = 3GM☉/R²',0,'Check the powers of r on each side.']]},
 l2m:{q:'Step 4. Solve for r.',o:[['r = R (M⊕ / 3M☉)^(1/3)',1,'This is the Hill-sphere radius: the region where Earth’s gravity competes with the Sun’s tidal pull.'],['r = R (3M⊕ / M☉)^(1/3)',0,'The 3 went to the wrong side.'],['r = R (M⊕ / 3M☉)^(1/2)',0,'r appears as r³ after you multiply through by r².']]},
 l2q:{q:'Look at the net-acceleration plot. If Roman drifts slightly outward past L2, what happens next?',o:[['Gravity now falls short of what the orbit needs, so it drifts farther out: L2 is unstable',1,'Right. L2 is a balance point, not a valley. Roman fires small thrusters every few weeks to stay near it.'],['Gravity pulls it back to L2 automatically',0,'Read the sign of the curve just beyond L2: provided minus required is negative there.'],['Nothing: L2 has no forces',0,'The forces are large; they only balance exactly at one distance.']]},
 l2v:{q:'Compare your two angular diameters. If Roman sat exactly at L2, would Earth hide the Sun?',o:[['No: Earth looks slightly smaller than the Sun, so it would only partly block it (an annular eclipse)',1,'Correct. Roman instead flies a large orbit around L2, staying fully in sunlight for steady solar power and temperature.'],['Yes: Earth would block the Sun completely and keep Roman in permanent shadow',0,'Compare the numbers: Earth subtends about 0.49°, the Sun about 0.53°.'],['They are exactly equal, a coincidence',0,'Close, but not equal; that difference matters for power and heat.']]},
 l2w:{q:'Why is L2 especially good for an infrared telescope like Roman?',o:[['The Sun, Earth and Moon all stay on one side, so one sunshade keeps the telescope cold and its temperature steady',1,'Yes. Infrared detectors see heat, so a cold, thermally stable telescope means less noise and steadier calibrations.'],['Infrared light is stronger at L2',0,'The light from galaxies is the same; the background from the telescope’s own warmth is what changes.'],['L2 is inside Earth’s magnetic field, which shields the detectors',0,'L2 is outside most of Earth’s protective magnetosphere.']]}
};
const TXT={
 l2y:{q:'Your approximation was within about 0.3% of the exact answer. Explain which step introduced the error and why it is so small. When would this approximation fail badly?',min:120},
 l2z:{q:'Engineering summary: in a few sentences, explain to a non-physicist why Roman can “park” 1.5 million km from Earth and still keep pace with it, and why it still needs a little fuel.',min:140}
};

function diagram(){const f=document.getElementById('l2Fig');const draw=()=>{const W=f.clientWidth,H=f.clientHeight,sx=Math.max(70,W*.12),ex=W*.62,cy=H/2,d=Math.min(W*.18,140);
 const pt=(x,y,lab,col,big)=>`<circle cx="${x}" cy="${y}" r="${big?6:4}" fill="${col}"/><text x="${x}" y="${y-12}" text-anchor="middle" font-size="13" fill="#e5e5e5" font-family="JetBrains Mono,monospace">${lab}</text>`;
 const Rx=ex-sx;const L4=[sx+Rx*Math.cos(1.047),cy-Rx*Math.sin(1.047)*.42],L5=[sx+Rx*Math.cos(1.047),cy+Rx*Math.sin(1.047)*.42];
 f.innerHTML=`<svg viewBox="0 0 ${W} ${H}"><defs><radialGradient id="sunG"><stop offset="0" stop-color="#fff6dd"/><stop offset=".5" stop-color="#ffcf6b"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="${sx}" cy="${cy}" rx="${Rx}" ry="${Rx*.42}" fill="none" stroke="#444" stroke-dasharray="3 6"/>
 <circle cx="${sx}" cy="${cy}" r="44" fill="url(#sunG)"/><text x="${sx}" y="${cy+64}" text-anchor="middle" font-size="13" fill="#a3a3a3" font-family="Inter,sans-serif">Sun</text>
 <circle cx="${ex}" cy="${cy}" r="9" fill="#4aa3ff"/><text x="${ex}" y="${cy+28}" text-anchor="middle" font-size="13" fill="#a3a3a3" font-family="Inter,sans-serif">Earth</text>
 ${pt(ex-d,cy,'L1','#ff3b42')}${pt(ex+d,cy,'L2','#ff3b42',1)}${pt(sx-Rx,cy,'L3','#777')}${pt(L4[0],L4[1],'L4','#777')}${pt(L5[0],L5[1],'L5','#777')}
 <ellipse cx="${ex+d}" cy="${cy}" rx="18" ry="34" fill="none" stroke="#ff3b42" stroke-opacity=".7"/><rect x="${ex+d+14}" y="${cy-38}" width="8" height="8" fill="#fff"/><text x="${ex+d+28}" y="${cy-30}" font-size="12" fill="#fff" font-family="Inter,sans-serif">Roman’s halo orbit</text>
 <line x1="${ex+12}" x2="${ex+d-8}" y1="${cy+46}" y2="${cy+46}" stroke="#fff"/><text x="${ex+d/2}" y="${cy+64}" text-anchor="middle" font-size="12" fill="#fff" font-family="JetBrains Mono,monospace">r ≈ 1.5×10⁹ m</text>
 <text x="${W-12}" y="${H-10}" text-anchor="end" font-size="12" fill="#777" font-family="Inter,sans-serif">Not to scale: L1 and L2 are really 100× closer to Earth than shown</text></svg>`};R.observe(f,draw)}
function balance(){const f=document.getElementById('balFig'),sl=document.getElementById('rSl2');f.innerHTML='<svg></svg>';const s=f.firstChild;
 const net=r=>(aSun(r)+aEar(r)-aReq(r))*1e5;
 const draw=()=>{const W=f.clientWidth,H=f.clientHeight,mL=56,mR=20,mT=20,mB=40,r0=0.8e9,r1=3e9,yMax=60,yMin=-35;const X=r=>mL+(r-r0)/(r1-r0)*(W-mL-mR),Y=v=>mT+(yMax-Math.max(yMin,Math.min(yMax,v)))/(yMax-yMin)*(H-mT-mB);
 let d='';for(let i=0;i<=200;i++){const r=r0+(r1-r0)*i/200;d+=(i?'L':'M')+X(r).toFixed(1)+' '+Y(net(r)).toFixed(1)}
 const r=+sl.value*1e9,v=net(r);let ax='';for(let rr=1e9;rr<=3e9;rr+=0.5e9)ax+=`<text x="${X(rr)}" y="${H-mB+18}" text-anchor="middle" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${(rr/1e9).toFixed(1)}</text>`;
 for(const t of[-20,0,20,40,60])ax+=`<text x="${mL-8}" y="${Y(t)+4}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="JetBrains Mono,monospace">${t}</text>`;
 s.innerHTML=`<rect x="${mL}" y="${Y(0)}" width="${W-mL-mR}" height="${Y(yMin)-Y(0)}" fill="#ff3b42" fill-opacity=".08"/><line x1="${mL}" x2="${W-mR}" y1="${Y(0)}" y2="${Y(0)}" stroke="#777"/>${ax}<path d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="${X(r)}" x2="${X(r)}" y1="${mT}" y2="${H-mB}" stroke="#ff3b42" stroke-dasharray="4 4"/><circle cx="${X(r)}" cy="${Y(v)}" r="6" fill="#ff3b42"/><text x="${W-mR}" y="${H-6}" text-anchor="end" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">distance from Earth r (10⁹ m)</text><text x="${mL}" y="14" font-size="12" fill="#a3a3a3" font-family="Inter,sans-serif">gravity provided − centripetal needed (10⁻⁵ m/s²)</text><text x="${W-mR-6}" y="${Y(0)+18}" text-anchor="end" font-size="12" fill="#ff8a8a" font-family="Inter,sans-serif">too little pull: drifts outward</text><text x="${W-mR-6}" y="${Y(0)-8}" text-anchor="end" font-size="12" fill="#e5e5e5" font-family="Inter,sans-serif">too much pull: falls inward</text>`;
 document.getElementById('rOut2').textContent=(+sl.value).toFixed(2)+'×10⁹ m';document.getElementById('balRead').textContent=`Sun ${R.sci(aSun(r),false,4)} + Earth ${R.sci(aEar(r),false,3)} vs needed ${R.sci(aReq(r),false,4)} m/s²`};
 sl.oninput=draw;R.observe(f,draw)}

const stages=[
{t:'Mission briefing',badge:['Liftoff','L2'],items:['l2a','l2b'],init:diagram,body:()=>`<p class="lead">Roman launched on a Falcon Heavy on August 30, 2026, then spent about three months traveling to a point roughly 1.5 million km from Earth, on the far side from the Sun. It parked there on purpose.</p>
<div class="fig" id="l2Fig" style="min-height:300px"></div>
<p>That point is called <b>L2</b>, the second Lagrange point. Webb is there too. In this mission you will prove why L2 exists, calculate where it is from first principles, and discover why Roman still needs a little fuel to stay there.</p>
<div class="box idea"><b>Physics you already know.</b> Newton’s law of gravitation, centripetal acceleration (a = ω²r), and Kepler’s third law. Nothing else.</div>${Q('l2a')}${Q('l2b')}`},
{t:'Kepler’s problem',badge:['Kepler','T²'],items:['l2c','l2d'],body:()=>`<p class="lead">Start with a puzzle: farther orbits are slower. So how can anything beyond Earth keep pace with it?</p>
<div class="box idea"><b>Kepler’s third law.</b> For orbits around the Sun, T² ∝ r³. With Earth’s orbit as the reference (T = 1 year at r = 1 AU):<div class="eq">T = (1 year) × (r / 1 AU)<sup>3/2</sup></div></div>
<div class="box"><b>Worked example.</b> Mars orbits at 1.524 AU. T = 1.524<sup>1.5</sup> = 1.88 years. (Real value: 1.88 years.)</div>
<p>L2 is about 1% farther from the Sun than Earth is. Predict how long an orbit at 1.01 AU would take if only the Sun pulled on it.</p>${Q('l2c')}${Q('l2d')}`},
{t:'Force balance at L2',badge:['Balancer','ΣF'],items:['l2e','l2f','l2g','l2h','l2i'],init:balance,body:()=>`<p class="lead">Test the idea with numbers. Put Roman at r = 1.50×10⁹ m beyond Earth and add up the pulls.</p>
<div class="box idea"><b>The condition for L2.</b> Both the Sun and Earth pull Roman toward the Sun. Together they must supply exactly the centripetal acceleration for a one-year orbit of radius R + r:<div class="eq">${fr('GM☉','(R + r)²')} + ${fr('GM⊕','r²')} = ω²(R + r)</div><p class="why" style="margin:0">R = 1 AU = 1.496×10¹¹ m (Sun to Earth). ω = 2π / (1 year), with 1 year = 3.156×10⁷ s.</p></div>
<div class="box note"><b>Checkpoint.</b> All three accelerations are a few thousandths of a m/s² or smaller. Carry at least 4 significant figures: the balance is decided in the third digit.</div>
${Q('l2e')}${Q('l2f')}${Q('l2g')}${Q('l2h')}${Q('l2i')}
<h3>See the balance</h3><p>Slide Roman toward and away from Earth. The curve shows how much the pulls exceed (above zero) or fall short of (below zero) what a one-year orbit needs.</p>
<div class="fig" id="balFig" style="min-height:300px"></div>
<div class="ctl"><div><label for="rSl2">Distance from Earth r <b id="rOut2"></b></label><input type="range" id="rSl2" min="0.8" max="2.8" step="0.01" value="1.2"></div><div class="read" id="balRead"></div></div>`},
{t:'Derive L2’s distance',badge:['Approximator','≈'],items:['l2j','l2k','l2l','l2m','l2n','l2o','l2p'],body:()=>`<p class="lead">Checking one distance works. Now derive where L2 must be, using an approximation physicists use constantly.</p>
<div class="box idea"><b>The small-quantity trick.</b> If x is tiny, (1 + x)ⁿ ≈ 1 + nx. Try it: 1.01² = 1.0201 ≈ 1 + 2(0.01) = 1.02. Here r/R ≈ 0.01, so the trick is very accurate.</div>
${Q('l2j')}${Q('l2k')}${Q('l2l')}${Q('l2m')}
${S().ok.l2m?`<div class="box note"><b>Your result</b><div class="eq">r ≈ R (M⊕ / 3M☉)<sup>1/3</sup></div><p class="why" style="margin:0">Use M⊕ = 5.972×10²⁴ kg and M☉ = 1.989×10³⁰ kg.</p></div>`:''}
${Q('l2n')}${Q('l2o')}${Q('l2p')}<p class="why">NASA’s figure for Roman’s distance is about 930,000 miles. Compare.</p>`},
{t:'Stability and station-keeping',badge:['Station Keeper','⇄'],items:['l2q','l2r'],init:balance,body:()=>`<p class="lead">You found where the forces balance. Is that balance stable?</p>
<p>Use the same plot. A stable point would push Roman back when it strays, like a marble in a bowl. An unstable point pushes it farther away, like a marble on a hilltop.</p>
<div class="fig" id="balFig" style="min-height:300px"></div>
<div class="ctl"><div><label for="rSl2">Distance from Earth r <b id="rOut2"></b></label><input type="range" id="rSl2" min="0.8" max="2.8" step="0.01" value="1.6"></div><div class="read" id="balRead"></div></div>
${Q('l2q')}<div class="box idea"><b>Operations at a distance.</b> Commands and data travel at the speed of light, 2.998×10⁸ m/s. Controllers cannot steer Roman in real time.</div>${Q('l2r')}`},
{t:'Shadows and temperature',badge:['Thermal Engineer','θ'],items:['l2t','l2u','l2v','l2w'],body:()=>`<p class="lead">Seen from L2, Earth sits almost directly in front of the Sun. Does Roman live in Earth’s shadow?</p>
<div class="box idea"><b>Angular size.</b> An object of radius ρ at distance d appears θ = 2 arctan(ρ/d) across. Earth’s radius is 6.371×10⁶ m; the Sun’s is 6.957×10⁸ m, at distance R + r from L2.</div>
${Q('l2t')}${Q('l2u')}${Q('l2v')}${Q('l2w')}`},
{t:'Check the approximation',badge:['L2 Navigator','★'],items:['l2x','l2y','l2z'],body:()=>`<p class="lead">A full numerical solution (no binomial approximation, with the Sun and Earth orbiting their shared center of mass) puts L2 at 1.5014×10⁹ m from Earth.</p>${Q('l2x')}${Q('l2y')}${Q('l2z')}`}
];
R.add({id:'l2',code:'Lagrange points',title:'Why L2?',course:'AP Physics 1',desc:'Derive where Roman parks, why it keeps pace with Earth, and why it still needs fuel to stay there.',
 consts:[['G','6.674×10⁻¹¹ N·m²/kg²'],['M☉','1.989×10³⁰ kg'],['M⊕','5.972×10²⁴ kg'],['1 AU','1.496×10¹¹ m'],['1 year','3.156×10⁷ s'],['c','2.998×10⁸ m/s']],
 stages,NUM,MCQ,TXT,summary:()=>S().ok.l2n?`L2 at ≈ ${R.sci(rHill)} m from Earth (${Math.round(rHill/1609.34).toLocaleString()} miles), ${(rHill/2.998e8).toFixed(1)} s light delay.`:''});
})();
