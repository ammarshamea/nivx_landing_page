/* NIVX website: language switch, GSAP page motion, Three.js 3D world */
{
const html=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=window.gsap,ST=window.ScrollTrigger,anim=!!G&&!reduce;
let lang='ar';

/* ---------- language ---------- */
const EN={n1:'Academy',n2:'Services',n3:'Process',n4:'Contact',cta:'Start a project',
h1a:'We code the future.',h1b:'And teach you to build it.',
hs:'NIVX is a hands-on coding academy and a software studio in one place. Learn from real projects, or let us build your idea from zero to launch.',
b1:'Browse courses',b2:'Request a service',b3:'Request this service',sc:'Scroll',
a_h:'Learn to code, from zero to professional',a_l:'Practical tracks taught in Arabic. Every lesson ends with working code and a project for your portfolio.',
lv1:'Beginner',lv2:'Intermediate',lv3:'Advanced',
t1:'Python from scratch',t1d:'Variables, conditions, functions and files, with daily exercises.',
t2:'Telegram bots',t2d:'Telebot, SQLite databases, and connecting bots to websites with requests.',
t3:'Web development',t3d:'HTML, CSS and JavaScript, then APIs and databases.',
t4:'IoT with ESP32',t4d:'Sensors, networking and dashboards that talk to the internet.',
d_h:'From lesson one, you write code that runs',d_l:'This is a complete Telegram bot in six lines. You type it yourself and watch it answer.',
d_c:'Illustration: the code and what appears in Telegram when it runs.',
s_h:'Software services built to last',s_l:'The same team that teaches builds your product, with clean, documented code.',
s1:'Websites and web apps',s2:'Telegram bots and automation',s3:'Mobile apps',s4:'IoT systems',s5:'Integrations and APIs',s6:'Consulting and code review',
p_h:'From idea to launch in four steps',
p1:'We listen',p1d:'A short session to understand the goal, the audience and the budget.',
p2:'We design the solution',p2d:'Interfaces, a technical plan and a clear timeline before any line of code.',
p3:'We build and test',p3d:'Weekly deliveries you can see and comment on.',
p4:'We launch and support',p4d:'Deployment, training for your team, and support after launch.',
e_h:'Choose how you work with NIVX',
e1:'Academy membership',e1a:'All learning tracks',e1b:'Weekly hands-on projects',e1c:'Community and support on Telegram',e1x:'Join now',
e2:'Fixed-price project',e2a:'Written scope and timeline',e2b:'Weekly deliveries',e2c:'You own the source code',e2x:'Get a quote',
e3:'Dedicated team',e3a:'Developers working on your product',e3b:'Weekly sync meeting',e3c:'Ongoing maintenance and development',e3x:'Talk to us',
c_h:'Have an idea? Let’s build it.',c_l:'Tell us about your project or the course you are interested in, and we will come back with the next step.',
f1:'Name',f2:'Email or Telegram handle',f3:'What do you need?',o1:'Software service',o2:'Course',o3:'Consultation',f4:'Project details',f5:'Send request'};
const AR={};
const SV=[
{i:'web',ar:'مواقع سريعة ولوحات تحكم ومتاجر، متجاوبة مع كل الشاشات.',en:'Fast sites, dashboards and stores that work on every screen.'},
{i:'bot',ar:'بوتات للمبيعات والدعم والحجوزات، مربوطة بموقعك وقاعدة بياناتك.',en:'Bots for sales, support and bookings, wired to your site and database.'},
{i:'mob',ar:'تطبيقات أندرويد وiOS بتجربة استخدام واضحة وأداء ثابت.',en:'Android and iOS apps with a clear experience and steady performance.'},
{i:'iot',ar:'حلول ESP32 وأجهزة تُدار عن بُعد ولوحات مراقبة.',en:'ESP32 solutions, remotely managed devices and monitoring dashboards.'},
{i:'api',ar:'نربط أدواتك ببعضها: دفع ورسائل وخرائط وأي خدمة خارجية.',en:'We connect your tools: payments, messaging, maps and any external service.'},
{i:'rev',ar:'نراجع مشروعك ونقترح بنية أفضل وأماناً أعلى قبل أن يكبر.',en:'We review your project and suggest better architecture and security before it grows.'}];
const NOTE={ar:'هذا نموذج عرض. يعمل الإرسال بعد ربط الموقع بسيرفر أو ببوت تيليجرام.',en:'This is a demo form. Sending goes live once the site is connected to a server or a Telegram bot.'};
let cur=0;
const tabs=$$('.tab');
function panel(play){
  tabs.forEach((t,i)=>t.setAttribute('aria-selected',i===cur));
  $('#pu').setAttribute('href','#i-'+SV[cur].i);
  $('#pt').textContent=tabs[cur].textContent;
  $('#pd').textContent=SV[cur][lang];
  if(play&&anim)G.fromTo(['#pt','#pd','.pan .ill'],{opacity:0,y:18},{opacity:1,y:0,duration:.5,stagger:.06,ease:'power3.out',overwrite:true});
}
tabs.forEach((t,i)=>t.addEventListener('click',()=>{cur=i;panel(true)}));
const langBtn=$('#lang');
function setLang(l,save){
  lang=l;html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
  $$('[data-i]').forEach(el=>{const k=el.dataset.i;if(!(k in AR))AR[k]=el.innerHTML;el.innerHTML=l==='en'&&EN[k]?EN[k]:AR[k]});
  langBtn.textContent=l==='ar'?'EN':'عربي';
  langBtn.setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل إلى العربية');
  $('#fnote').textContent='';
  panel(false);
  if(save){try{localStorage.setItem('nivx-lang',l)}catch(e){}}
  if(ST)ST.refresh();
}
langBtn.addEventListener('click',()=>setLang(lang==='ar'?'en':'ar',true));
try{if(localStorage.getItem('nivx-lang')==='en')setLang('en',false)}catch(e){}
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fnote').textContent=NOTE[lang]});

/* ---------- GSAP: page motion ---------- */
const st={k:anim?0:1};
try{if(anim){
  if(ST)G.registerPlugin(ST);
  G.set('.ln>span',{yPercent:115});G.set('.hf',{opacity:0,y:26});G.set('.nav',{yPercent:-100});
  G.timeline({delay:2.6,defaults:{ease:'power3.out'}})
   .to('.nav',{yPercent:0,duration:.8})
   .to('.ln>span',{yPercent:0,duration:1.1,stagger:.14},'<0.1')
   .to('.hf',{opacity:1,y:0,duration:.8,stagger:.12},'<0.45');
  G.to(st,{k:1,duration:2.6,ease:'power3.out',delay:2.3});
  if(ST){
    G.set('.rv',{opacity:0,y:42});
    ST.batch('.rv',{start:'top 92%',once:true,onEnter:b=>G.to(b,{opacity:1,y:0,duration:.9,ease:'power3.out',stagger:.09,overwrite:true})});
    G.utils.toArray('.ghost').forEach(g=>G.fromTo(g,{xPercent:-10},{xPercent:6,ease:'none',scrollTrigger:{trigger:g.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
    G.fromTo('.pline',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.proc',start:'top 75%',end:'bottom 55%',scrub:true}});
    G.set('.cl',{opacity:0,x:-14});G.set('.msg',{opacity:0,y:14,scale:.94});
    G.timeline({scrollTrigger:{trigger:'.stage',start:'top 78%',once:true}})
     .to('.cl',{opacity:1,x:0,duration:.35,stagger:.15})
     .to('.msg',{opacity:1,y:0,scale:1,duration:.45,stagger:.55,ease:'back.out(1.6)'},'+=0.25');
  }
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    $$('.tilt').forEach(c=>{
      c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;G.to(c,{rotationY:x*12,rotationX:-y*12,transformPerspective:800,duration:.4,ease:'power2.out'})});
      c.addEventListener('pointerleave',()=>G.to(c,{rotationY:0,rotationX:0,duration:.7,ease:'power3.out'}));
    });
    $$('.mag').forEach(b=>{
      const qx=G.quickTo(b,'x',{duration:.4,ease:'power3'}),qy=G.quickTo(b,'y',{duration:.4,ease:'power3'});
      b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.25);qy((e.clientY-r.top-r.height/2)*.35)});
      b.addEventListener('pointerleave',()=>{qx(0);qy(0)});
    });
  }
}}catch(err){st.k=1;$$('.rv,.hf,.cl,.msg,.nav,.ln>span').forEach(el=>el.removeAttribute('style'))}

/* ---------- Three.js: 3D world behind the page ---------- */
try{if(window.THREE){
  const T=THREE,cv=$('#gl');
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
  R.setClearColor(0x000000,0);R.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene();scene.fog=new T.FogExp2(0x050507,.045);
  const cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.set(0,0,8);
  scene.add(new T.AmbientLight(0xffffff,.55));
  const dl=new T.DirectionalLight(0xffffff,.95);dl.position.set(3,4,6);scene.add(dl);
  const pl=new T.PointLight(0xe5262e,2.4,30);pl.position.set(-4,-2,4);scene.add(pl);

  // the NIVX mark, extruded from the same outline as the flat logo
  const U=p=>new T.Vector2((p[0]-298.5)/100,-(p[1]-355.5)/100);
  const shape=pts=>new T.Shape(pts.map(U));
  const D=.7,solid=(sh,mat)=>{const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false}),mat);m.position.z=-D/2;return m};
  const mW=new T.MeshStandardMaterial({color:0xf4f4f6,metalness:.25,roughness:.42});
  const mK=new T.MeshStandardMaterial({color:0x09090c,metalness:.7,roughness:.35});
  const mR=new T.MeshBasicMaterial({color:0xe5262e});
  const outer=[[250,361],[399,361],[597,541],[597,711]],inner=[[266.8,368],[396.3,368],[590,544.1],[590,694]];
  const ring=shape(outer);ring.holes.push(new T.Path(inner.map(U)));
  const logo=new T.Group();
  logo.add(solid(shape([[0,9.4],[0,404],[180,577],[180,457],[98,371],[98,223],[250,361],[388.6,361]]),mW));
  logo.add(solid(shape([[456,97],[456,212],[511,273],[511,463],[597,541],[597,230]]),mW));
  logo.add(solid(shape([[0,0],[399,361],[388.6,361],[0,9.4]]),mR));
  logo.add(solid(ring,mR));
  logo.add(solid(shape(inner),mK));
  const gc=document.createElement('canvas');gc.width=gc.height=256;
  const gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,0,128,128,128);
  gg.addColorStop(0,'rgba(229,38,46,.55)');gg.addColorStop(.5,'rgba(229,38,46,.14)');gg.addColorStop(1,'rgba(229,38,46,0)');
  gx.fillStyle=gg;gx.fillRect(0,0,256,256);
  const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(gc),blending:T.AdditiveBlending,depthWrite:false,transparent:true}));
  glow.scale.set(17,17,1);glow.position.z=-2;
  const hero=new T.Group();hero.add(glow);hero.add(logo);scene.add(hero);

  // floating binary digits
  const small=innerWidth<860;
  const digit=ch=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='bold 50px monospace';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(ch,32,35);return new T.CanvasTexture(c)};
  const dust=(n,color,size,op,ch)=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*26;a[i*3+1]=5-Math.random()*32;a[i*3+2]=-11+Math.random()*14}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));
    const p=new T.Points(g,new T.PointsMaterial({color,size,map:digit(ch),transparent:true,opacity:op,depthWrite:false}));scene.add(p);return p};
  const d1=dust(small?240:480,0xff4d55,.17,.6,'1'),d2=dust(small?200:420,0xffffff,.15,.38,'0');

  // floor grid
  const grid=new T.GridHelper(90,90,0xe5262e,0x1d1d26);grid.material.transparent=true;grid.material.opacity=.38;scene.add(grid);

  // code symbols, extruded in 3D, that drift past as the page scrolls
  const stroke=(pts,w)=>{const L=[],Rr=[],n=pts.length;
    for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[i],c=pts[Math.min(n-1,i+1)];
      let ax=b[0]-a[0],ay=b[1]-a[1],bx=c[0]-b[0],by=c[1]-b[1];
      if(i===0){ax=bx;ay=by}if(i===n-1){bx=ax;by=ay}
      const la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);ax/=la;ay/=la;bx/=lb;by/=lb;
      let nx=-(ay+by),ny=ax+bx;const nl=Math.hypot(nx,ny);nx/=nl;ny/=nl;
      const k=(w/2)/(nx*-ay+ny*ax);
      L.push([b[0]+nx*k,b[1]+ny*k]);Rr.push([b[0]-nx*k,b[1]-ny*k])}
    return L.concat(Rr.reverse())};
  const mD=new T.MeshStandardMaterial({color:0x15151c,metalness:.6,roughness:.4});
  const mE=new T.LineBasicMaterial({color:0xff4d55,transparent:true,opacity:.8});
  const glyph=(pts,w,red,x,y)=>{const g=new T.ExtrudeGeometry(new T.Shape(stroke(pts,w).map(q=>new T.Vector2(q[0],q[1]))),{depth:.3,bevelEnabled:false});
    const o=new T.Group();o.add(new T.Mesh(g,red?mR:mD));if(!red)o.add(new T.LineSegments(new T.EdgesGeometry(g),mE));o.position.set(x||0,y||0,-.15);return o};
  const flip=pts=>pts.map(q=>[-q[0],q[1]]);
  const LT=[[.38,.62],[-.3,0],[.38,-.62]],GT=flip(LT),LB=[[.42,1],[.08,1],[.08,.22],[-.2,0],[.08,-.22],[.08,-1],[.42,-1]],BAR=[[-.42,0],[.42,0]];
  const sym=(parts,y,sx)=>{const o=new T.Group();parts.forEach(q=>o.add(q));o.position.set(sx,y,-2.5);o.userData={sx,y};scene.add(o);return o};
  const box=(w,h,x,y)=>{const m=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,.3)),mE);m.position.set(x,y,0);return m};
  const cube=new T.Mesh(new T.BoxGeometry(.3,.3,.3),mR);
  const dot=new T.Mesh(new T.BoxGeometry(.14,.14,.3),mR);dot.position.set(-1.22,.8,0);
  const fl=[
    sym([glyph(LT,.2,false,-1.15),glyph([[.22,.8],[-.22,-.8]],.2,true),glyph(GT,.2,false,1.15)],-4.5,1),            // </>
    sym([glyph(LB,.18,false,-.75),cube,glyph(flip(LB),.18,false,.75)],-8,-1),                                       // { }
    sym([box(3,2,0,0),box(3,.4,0,.8),dot,glyph([[-.2,.36],[.18,0],[-.2,-.36]],.14,false,-.95,-.2),glyph([[-.32,0],[.32,0]],.14,true,-.2,-.56)],-11.5,1), // terminal >_
    sym([glyph(BAR,.18,false,-.7,.24),glyph(BAR,.18,false,-.7,-.24),glyph(GT,.2,true,.55)],-15,-1)                   // =>
  ];
  // a git branch graph behind the contact section
  const globe=new T.Group();
  const ln=(pts,color,op)=>new T.Line(new T.BufferGeometry().setFromPoints(pts.map(q=>new T.Vector3(q[0],q[1],0))),new T.LineBasicMaterial({color,transparent:true,opacity:op}));
  const node=(x,y,red)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.17,1),red?mR:mW);m.position.set(x,y,0);return m};
  globe.add(ln([[0,-2.7],[0,2.7]],0xf4f4f6,.7),ln([[0,-1.35],[1.35,-.5],[1.35,.5],[0,1.35]],0xe5262e,1),ln([[0,0],[-1.35,.85],[-1.35,2.1]],0xe5262e,1));
  [-2.7,-1.35,0,1.35,2.7].forEach(y=>globe.add(node(0,y,false)));
  [[1.35,-.5],[1.35,.5],[-1.35,.85],[-1.35,2.1]].forEach(q=>globe.add(node(q[0],q[1],true)));
  globe.position.set(0,-20.2,-3.5);scene.add(globe);

  let tx=0,ty=0,mx=0,my=0;
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
  const fit=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  fit();addEventListener('resize',fit);
  html.classList.add('gl');
  const clock=new T.Clock();
  const frame=()=>{
    requestAnimationFrame(frame);
    if(document.hidden)return;
    const t=reduce?0:clock.getElapsedTime(),vh=innerHeight,sy=window.scrollY||0;
    const p=Math.min(1,sy/Math.max(1,html.scrollHeight-vh)),h=Math.min(1.4,sy/vh);
    const mob=innerWidth<860,side=lang==='ar'?-1:1,s=mob?.25:.47;
    mx+=(tx-mx)*.05;my+=(ty-my)*.05;
    hero.position.x+=((mob?0:side*2.9)-hero.position.x)*.06;
    hero.position.y=(mob?1.5:.1)+h*6.5+Math.sin(t*.8)*.08;
    hero.scale.setScalar(s*(.5+.5*st.k));
    logo.rotation.y=(1-st.k)*-2.8+Math.sin(t*.5)*.3+mx*.45+h*1.3;
    logo.rotation.x=my*-.22+Math.sin(t*.4)*.05;
    cam.position.y=-p*20;cam.position.x=mx*.25;
    grid.position.y=cam.position.y-3.4;grid.position.z=(p*28)%1;
    d1.rotation.y=t*.012;d2.rotation.y=-t*.008;
    fl.forEach((m,i)=>{m.position.x=m.userData.sx*(mob?.95:4.6);m.position.y=m.userData.y+Math.sin(t*.6+i)*.15;m.scale.setScalar(mob?.55:1);m.rotation.y=Math.sin(t*.5+i*1.7)*.7;m.rotation.x=Math.sin(t*.35+i)*.2});
    globe.rotation.y=Math.sin(t*.4)*.6;globe.scale.setScalar(mob?.75:1);
    R.render(scene,cam);
  };
  frame();
}}catch(err){html.classList.remove('gl')}
}
