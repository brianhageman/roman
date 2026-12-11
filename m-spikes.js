(function(){
const R=RSL,Q=R.Q,fr=R.fr,S=()=>R.S;
const N=256;
function fft1(re,im,inv){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
 for(let len=2;len<=n;len<<=1){const a=2*Math.PI/len*(inv?1:-1),wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let j=0;j<len/2;j++){const ur=re[i+j],ui=im[i+j],k=i+j+len/2,vr=re[k]*cr-im[k]*ci,vi=re[k]*ci+im[k]*cr;re[i+j]=ur+vr;im[i+j]=ui+vi;re[k]=ur-vr;im[k]=ui-vi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t}}}}
function aperture(cfg){const A=new Float64Array(N*N),Rr=N*.36,c=N/2;const struts=[];
 if(cfg.preset==='hubble')[0,90,180,270].forEach(d=>struts.push([d,0]));else if(cfg.preset==='three')[90,210,330].forEach(d=>struts.push([d,0]));else if(cfg.preset==='pin')[90,210,330].forEach(p=>{struts.push([p+15,1]);struts.push([p-15,-1])});else if(cfg.preset==='custom')for(let k=0;k<cfg.n;k++)struts.push([90+k*360/cfg.n,cfg.off?1:0]);
 const obs=cfg.preset==='circle'?0:.32,w=cfg.w||1.2;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-c,dy=y-c,r=Math.hypot(dx,dy);let v=r<=Rr&&r>=obs*Rr?1:0;
  if(v)for(const [deg,off] of struts){const a=deg*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a);const ox=-uy*Rr*.25*off,oy=ux*Rr*.25*off;const px=dx-ox,py=dy-oy;const along=px*ux+py*uy,perp=Math.abs(-px*uy+py*ux);if(along>0&&perp<w){v=0;break}}
  A[y*N+x]=v}return A}
function pattern(A){const re=Float64Array.from(A),im=new Float64Array(N*N),rr=new Float64Array(N),ii=new Float64Array(N);
 for(let y=0;y<N;y++){for(let x=0;x<N;x++){rr[x]=re[y*N+x];ii[x]=im[y*N+x]}fft1(rr,ii);for(let x=0;x<N;x++){re[y*N+x]=rr[x];im[y*N+x]=ii[x]}}
 for(let x=0;x<N;x++){for(let y=0;y<N;y++){rr[y]=re[y*N+x];ii[y]=im[y*N+x]}fft1(rr,ii);for(let y=0;y<N;y++){re[y*N+x]=rr[y];im[y*N+x]=ii[y]}}
 const P=new Float64Array(N*N);let mx=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const sx=(x+N/2)%N,sy=(y+N/2)%N,i=y*N+x,v=re[i]**2+im[i]**2;P[sy*N+sx]=v;if(v>mx)mx=v}
 for(let i=0;i<P.length;i++)P[i]/=mx;return P}
function sim(){const cv=document.getElementById('spCv'),sel=document.getElementById('spSel'),ns=document.getElementById('spN'),off=document.getElementById('spOff'),ws=document.getElementById('spW');
 const cfg=()=>({preset:sel.value,n:+ns.value,off:off.checked,w:+ws.value});let A=null,P=null;
 const compute=()=>{const c=cfg();document.getElementById('spNo').textContent=c.n;document.getElementById('spWo').textContent=c.w.toFixed(1)+' px';document.getElementById('custom').hidden=c.preset!=='custom';A=aperture(c);P=pattern(A)};
 const draw=R.canvas(cv,(ctx,W,H)=>{if(!A)compute();const side=W>=560,s=Math.min(side?(W-30)/2:W-20,side?H-40:(H-50)/2);const img1=ctx.createImageData(N,N),img2=ctx.createImageData(N,N);
  for(let i=0;i<N*N;i++){const a=A[i]*255;img1.data.set([a,a,a,255],i*4);const L=Math.max(0,Math.min(1,(Math.log10(P[i]+1e-12)+6)/6));img2.data.set([255*Math.min(1,L*1.3),255*L*L*.9,255*L**3,255],i*4)}
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);const t1=document.createElement('canvas'),t2=document.createElement('canvas');t1.width=t2.width=N;t1.height=t2.height=N;t1.getContext('2d').putImageData(img1,0,0);t2.getContext('2d').putImageData(img2,0,0);
  const x1=10,y1=28,x2=side?20+s:10,y2=side?28:38+s;ctx.imageSmoothingEnabled=true;ctx.drawImage(t1,x1,y1,s,s);ctx.drawImage(t2,N*.25,N*.25,N*.5,N*.5,x2,y2,s,s);
  ctx.fillStyle='#e5e5e5';ctx.font='13px Inter,sans-serif';ctx.fillText('Aperture (what the starlight passes through)',x1,y1-8);ctx.fillText('Image of a star (computed diffraction pattern, log stretch)',x2,y2-8)});
 const go=()=>{compute();draw()};[sel,ns,off,ws].forEach(e=>e.oninput=go);sel.onchange=go}

const NUM={
 p2a:{l:'Distance from center to the first dark fringe: 650 nm laser, 0.10 mm slit, screen 2.0 m away',u:'mm',exp:()=>2*650e-9/1e-4*1e3,tol:.02,hint:v=>Math.abs(v/(2*650e-9/1e-4)-1)<.03?'That is in meters. Convert to millimeters.':null},
 p2b:{l:'A hair in the same laser beam gives a first dark fringe 18 mm from center at 2.0 m. Hair width?',u:'μm',exp:()=>2*650e-9/18e-3*1e6,tol:.03},
 p3c:{l:'Minimum number of distinct strut orientations that would produce 12 spikes',u:'',exp:()=>6,abs:.01},
 p4a:{l:'Predict: 5 equally spaced radial struts give how many spikes?',u:'spikes',exp:()=>10,abs:.01},
 p4b:{l:'Predict: 8 equally spaced radial struts give how many spikes?',u:'spikes',exp:()=>8,abs:.01}
};
const MCQ={
 p1a:{q:'What causes the spikes around bright stars in telescope images?',o:[['Diffraction: light waves spread as they pass the straight edges of the struts holding the secondary mirror',1,'Right. Every straight edge in the light path spreads starlight into a line perpendicular to that edge.'],['Rays of light physically shooting out of the star',0,'Stars are round; the spikes come from the telescope.'],['Scratches on the mirror',0,'Scratches scatter light randomly, not into crisp, symmetric spikes.'],['The star spinning',0,'Rotation does not produce spikes.']]},
 p1b:{q:'Hubble’s stars have 4 spikes, Webb’s have 6 bright ones (plus 2 faint), and Roman’s have 12. What does that tell you?',o:[['The spike pattern is a fingerprint of each telescope’s design, not a property of the stars',1,'Exactly. The same star photographed by all three would show three different patterns.'],['Roman sees more detail in stars',0,'Spike count has nothing to do with resolution.'],['Roman’s stars are brighter',0,'Brightness changes spike length, not count.']]},
 p2c:{q:'You swap in a narrower slit. What happens to the pattern on the screen?',o:[['It spreads out wider',1,'Yes: the angle scales as λ/a, so a smaller opening spreads light more. Thin struts make long spikes for the same reason.'],['It shrinks',0,'Check y = Lλ/a: a smaller a gives a larger y.'],['It stays the same',0,'The slit width appears in the formula.']]},
 p3a:{q:'Hubble’s secondary mirror is held by 4 thin vanes in a cross (two straight lines through the center). How many spikes?',o:[['4',1,'Each line makes a spike pair perpendicular to it. Two perpendicular lines give 4 spikes, the familiar Hubble cross.'],['8',0,'Opposite vanes form one straight line, so they share a spike pair.'],['2',0,'Each line gives two spikes (one each way).']]},
 p3b:{q:'Three struts at 120° from each other, each from the rim to the center (none lined up with another). How many spikes?',o:[['6',1,'Three orientations, each making a spike pair: 6. That is why Webb’s pattern has six bright spikes.'],['3',0,'Each strut spreads light both ways along its perpendicular.'],['12',0,'Only three distinct edge orientations are present.']]},
 p4c:{q:'Use the width slider. What happens to the spikes when the struts get thinner?',o:[['They extend farther from the star (spread wider) but carry less light',1,'Right. Less blocked area means less diffracted light, spread over a wider angle (θ ≈ λ/w).'],['They get shorter and brighter',0,'Watch the right panel again as the width shrinks.'],['They disappear entirely',0,'Any opaque edge diffracts.']]},
 p4d:{q:'Turn on “Offset struts” with 6 custom struts. The struts no longer pass through the center. Does the spike count change?',o:[['No: spike direction depends only on each edge’s orientation, and offset struts are still parallel in pairs',1,'Right. Position doesn’t matter; orientation does. That is why the bipod design, with six different directions, is needed for 12 spikes.'],['Yes: offset struts double the spikes',0,'Look again: parallel edges, wherever they sit, share one spike direction.'],['The spikes disappear',0,'Every straight edge still diffracts.']]},
 p6a:{q:'Why do Roman scientists care about modeling the 12-spike pattern precisely?',o:[['Spikes from bright foreground stars can overlap faint galaxies; a known pattern can be modeled and subtracted',1,'Yes. With hundreds of thousands of galaxies per image, contamination must be handled systematically.'],['To make the images prettier',0,'Image processors do like them, but the science reason is contamination.'],['To measure the star’s distance',0,'Spike length depends on brightness, not distance.']]}
};
const TXT={
 p5a:{q:'Describe your print-and-test results: your mask designs (strut number and arrangement), how you photographed a point light, the spikes you saw, and whether they matched your predictions.',min:140},
 p6b:{q:'Explain to a classmate, using single-slit diffraction, why Roman’s stars have 12 spikes. Include the rule you discovered and one limitation of this explanation.',min:140}
};
const stages=[
{t:'Mission briefing',badge:['Spike Spotter','12'],items:['p1a','p1b'],body:()=>`<p class="lead">Every bright star in Roman’s first images wears a distinctive 12-pointed crown of spikes. Hubble’s stars show 4, Webb’s show 6 bright ones. Why?</p>
<div class="box idea"><b>Your mission.</b> Start from single-slit diffraction, discover the rule that connects strut geometry to spike count, test it in a real Fourier-optics simulator, then 3D-print masks and photograph the result.</div>
<p class="why">This mission goes beyond AP Physics 1 (waves and optics are in AP Physics 2), so it suits a capstone or an extension.</p>${Q('p1a')}${Q('p1b')}`},
{t:'Single-slit diffraction',badge:['Slit Master','a'],items:['p2a','p2b','p2c'],body:()=>`<p class="lead">Light passing a narrow opening, or a thin obstacle, spreads out. The narrower the gap, the wider the spread.</p>
<div class="box idea"><b>Dark fringes</b> of a single slit of width a appear where<div class="eq">a sin θ = mλ   (m = 1, 2, 3…)</div>On a screen a distance L away, for small angles<div class="eq">y<sub>m</sub> = ${fr('mLλ','a')}</div><p class="why" style="margin:0">A thin obstacle (a hair, a strut) of width w makes the same pattern as a slit of width w (Babinet’s principle).</p></div>
<div class="box"><b>Worked example.</b> Green light (532 nm), a 0.20 mm slit, a screen 1.5 m away: y₁ = (1.5)(532×10⁻⁹)/(2.0×10⁻⁴) = 4.0 mm.</div>${Q('p2a')}${Q('p2b')}${Q('p2c')}`},
{t:'The spike rule',badge:['Pattern Detective','N'],items:['p3a','p3b','p3c'],init:sim,body:()=>`<p class="lead">A straight strut acts like a long, thin obstacle. It spreads light only perpendicular to its length, making a line of light: a spike pair.</p>
<div class="box idea"><b>The rule.</b> Each distinct straight-edge orientation produces one spike pair, perpendicular to that edge. Two struts lined up along the same line share one pair.</div>
<p>Use the simulator to check each answer. It computes the actual diffraction pattern of the aperture with a fast Fourier transform, the same math optical engineers use.</p>
${simUI()}${Q('p3a')}${Q('p3b')}${Q('p3c')}<p class="why">NASA attributes Roman’s spikes to the struts that hold its secondary mirror. Try the bipod preset: six struts in three pairs, with six different directions.</p>`},
{t:'Fourier lab',badge:['Fourier Optician','F'],items:['p4a','p4b','p4c','p4d'],init:sim,body:()=>`<p class="lead">Predict first, then test with the custom aperture. Choose “Custom struts” and set the count.</p>${simUI('custom')}${Q('p4a')}${Q('p4b')}${Q('p4c')}${Q('p4d')}`},
{t:'Print and test',badge:['Maker','3D'],items:['p5a'],body:()=>`<p class="lead">Now test real light. Make masks and photograph a point source.</p>
<ol class="work"><li><b>Design masks.</b> In your CAD tool, make 40 mm disks, 1.5 mm thick, with a 30 mm opening crossed by thin struts (0.8–1.2 mm wide). Make at least three: 4 struts in a cross, 3 struts at 120°, and 6 offset struts.</li><li><b>Print</b> in black PLA. Lightly sand the strut edges.</li><li><b>Photograph.</b> Hold each mask flat over a phone camera lens. In a dark room, photograph a small, bright light (a flashlight with tape over all but a pinhole, or a distant streetlight) from at least 5 m away. Use manual focus at infinity if your camera allows it.</li><li><b>Compare</b> each photo with your prediction and with the simulator.</li></ol>
<div class="box note"><b>Safety.</b> Never point a camera through a mask at the Sun, and never look into a laser.</div>${Q('p5a')}`},
{t:'Why it matters',badge:['Optics Engineer','★'],items:['p6a','p6b'],body:()=>`<p class="lead">Spikes are beautiful, but for a survey telescope they are a systematic error to control.</p>${Q('p6a')}${Q('p6b')}`}
];
function simUI(def){return `<div class="fig" style="min-height:330px"><canvas id="spCv"></canvas></div>
<div class="ctl"><div><label for="spSel">Aperture</label><select id="spSel" style="font:16px Inter;padding:8px;border-radius:8px;background:var(--panel);color:var(--ink);border:1px solid var(--line)"><option value="circle">Plain circle</option><option value="hubble">4 struts in a cross (Hubble-like)</option><option value="three">3 struts at 120°</option><option value="pin">6 struts in 3 bipod pairs</option><option value="custom" ${def==='custom'?'selected':''}>Custom struts</option></select></div>
<div><label for="spW">Strut width <b id="spWo"></b></label><input type="range" id="spW" min="0.6" max="4" step="0.2" value="1.2"></div></div>
<div class="ctl" id="custom" style="margin-top:8px"><div><label for="spN">Number of struts <b id="spNo"></b></label><input type="range" id="spN" min="1" max="9" step="1" value="5"></div><label style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" id="spOff" style="width:22px;height:22px"> Offset struts (don’t pass through center)</label></div>`}
R.add({id:'spikes',code:'Diffraction',title:'Twelve spikes',course:'Capstone / AP Physics 2',desc:'Explain Roman’s 12-point stars with single-slit diffraction, a Fourier optics simulator, and 3D-printed masks.',
 consts:[['Red laser λ','650 nm'],['Green laser λ','532 nm'],['1 μm','10⁻⁶ m']],stages,NUM,MCQ,TXT});
})();
