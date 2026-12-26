export const pageScript = `
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* To use real photos, add entries such as  choco:'data:image/jpeg;base64,...'  */
const PHOTOS={};
const menu=[
['choco','Chocolate Oats','Oats','Cocoa oats topped with banana and chocolate.'],
['nuts','Power Nuts Oats','Oats','Creamy oats loaded with almonds, cashews and pistachios.'],
['peanut','Peanut Smoothie Oatmeal','Oats','Peanut smoothie swirled through oats with banana.'],
['amla','Amla Citrus Blast','Drinks','Tangy amla with citrus, served cold.'],
['abc','ABC Juice','Drinks','Apple, beetroot and carrot.'],
['ragi','Ragi Latte','Drinks','A warm, earthy cup made with ragi.'],
['shake','Chocolate Smoothie Shake','Drinks','Thick, chilled and chocolatey.'],
['paneer','Paneer Veg Salad','Salads','Paneer cubes with fresh crunchy vegetables.'],
['sprouts','Sprouts Salad','Salads','Mixed sprouts with onion, tomato and lemon.']];
const teaser=[['kanji','Fermented Kanji'],['fruit','Fruit Salad'],['yoghurt','Fermented Yoghurt']];
const plans=[
{n:'Weight Loss',p:3499,c:'sprouts',m:['Sprouts Salad','Amla Citrus Blast','ABC Juice']},
{n:'Balanced Meal',p:3999,c:'nuts',m:['Power Nuts Oats or Chocolate Oats','ABC Juice or Ragi Latte','Sprouts Salad']},
{n:'Protein Meal',p:4499,c:'paneer',m:['Paneer Veg Salad','Peanut Smoothie Oatmeal','Chocolate Smoothie Shake']}];
const faqAccordionList=$("#faq-list");
if(faqAccordionList){
 let faqTransitionId=0,faqClosing=Promise.resolve();
 const closeFaqItem=item=>{
  const button=item.querySelector(".faq-question"),answer=item.querySelector(".faq-answer");
  button.setAttribute("aria-expanded","false");
  if(calm){answer.hidden=true;item.classList.remove("is-open");return Promise.resolve()}
  const height=answer.getBoundingClientRect().height;
  return answer.animate([{height:height+"px",opacity:1},{height:"0px",opacity:0}],{duration:260,easing:"ease-in-out"}).finished.then(()=>{
   if(button.getAttribute("aria-expanded")==="false"){answer.hidden=true;item.classList.remove("is-open")}
  });
 };
 const openFaqItem=item=>{
  const button=item.querySelector(".faq-question"),answer=item.querySelector(".faq-answer");
  answer.hidden=false;item.classList.add("is-open");button.setAttribute("aria-expanded","true");
  if(!calm)answer.animate([{height:"0px",opacity:0},{height:answer.scrollHeight+"px",opacity:1}],{duration:260,easing:"ease-out"});
 };
 faqAccordionList.addEventListener("click",async event=>{
  const button=event.target.closest(".faq-question");
  if(!button||!faqAccordionList.contains(button))return;
  const item=button.closest(".faq-item"),requestId=++faqTransitionId;
  if(button.getAttribute("aria-expanded")==="true"){faqClosing=closeFaqItem(item);await faqClosing;return}
  await faqClosing;
  if(requestId!==faqTransitionId)return;
  const openButton=faqAccordionList.querySelector('.faq-question[aria-expanded="true"]');
  if(openButton){faqClosing=closeFaqItem(openButton.closest(".faq-item"));await faqClosing;if(requestId!==faqTransitionId)return}
  openFaqItem(item);
 });
}

/* ---- 3D dishes ---- */
let make=null,R=null;
try{
if(!$('#stage').closest('.hero-compat').hidden){
const T=globalThis.THREE;
if(!T||!$('#stage'))return;
const M=(c,r=.5,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,side:T.DoubleSide},o));
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
const lathe=a=>new T.LatheGeometry(a.map(v=>new T.Vector2(v[0],v[1])),64);
const cyl=(a,b,h,n=40)=>new T.CylinderGeometry(a,b,h,n),ball=r=>new T.SphereGeometry(r,16,12),box=(a,b,c)=>new T.BoxGeometry(a,b,c),tor=(r,t,a=6.2832)=>new T.TorusGeometry(r,t,10,48,a);
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function scatter(g,n,geo,color,rad,y,sc,rough=.5){for(let i=0;i<n;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*rad,o=add(g,geo,M(color,rough),Math.cos(a)*r,y+rnd()*.12+(1-r/rad)*.16,Math.sin(a)*r);o.rotation.set(rnd()*3,rnd()*3,rnd()*3);if(sc)o.scale.set(...sc)}}
function bowl(g,outer,food){
 add(g,lathe([[0,-.8],[.75,-.8],[1.3,-.55],[1.65,-.1],[1.8,.35]]),M(outer,.25));
 add(g,lathe([[1.8,.35],[1.72,.39],[1.62,.36],[1.5,-.05],[1.15,-.5],[0,-.62]]),M(0xffffff,.3));
 add(g,tor(1.72,.055),M(0xffffff,.3),0,.36).rotation.x=Math.PI/2;
 add(g,cyl(1.56,1.2,.45),M(food,.8),0,-.08)}
const banana=(g,x,z)=>{for(let i=0;i<4;i++){const b=add(g,cyl(.3,.3,.09),M(0xffe9a0),x+i*.1,.3+i*.05,z+i*.27);b.rotation.set(.45,0,-.2);add(b,cyl(.09,.09,.1),M(0xe8c258))}};
const mint=(g,x,y,z)=>{for(let i=0;i<3;i++){const l=add(g,ball(.2),M(0x4caf24,.5),x+Math.cos(i*2.1)*.18,y,z+Math.sin(i*2.1)*.18);l.scale.set(1,.15,.55);l.rotation.y=-i*2.1}};
const oats=(g,c)=>scatter(g,110,ball(.07),c,1.4,.1,[1,.4,.7],.9);
function glass(g,liquid,o){o=o||{};
 add(g,cyl(.74,.58,1.9),M(liquid,.25),0,.02);
 add(g,cyl(.84,.64,2.5,48).clone(),M(0xffffff,.05,{transparent:true,opacity:.18,depthWrite:false}),0,.2).castShadow=false;
 add(g,tor(.84,.03),M(0xe8f4f4,.1),0,1.45).rotation.x=Math.PI/2;
 add(g,cyl(.64,.64,.12),M(0xdfeeee,.1),0,-1.05);
 const s=add(g,cyl(.06,.06,2.6,12),M(o.straw||0x3f8f16,.4),.3,.9,0);s.rotation.z=-.28;
 if(o.foam)add(g,cyl(.75,.74,.16),M(o.foam,.9),0,1.0)}
const slice=(g,c,inner,x,y,z)=>{const w=new T.Group;w.position.set(x,y,z);g.add(w);add(w,cyl(.42,.42,.1),M(c));add(w,cyl(.33,.33,.12),M(inner));for(let i=0;i<4;i++)add(w,box(.64,.13,.025),M(0xfff6d8)).rotation.y=i*.785;w.rotation.set(1.35,0,.2)};
const D={
choco(g){bowl(g,0x6b3b20,0x7a4a2a);oats(g,0xb9875a);banana(g,.45,-.75);for(let i=0;i<9;i++){const c=add(g,box(.26,.12,.26),M(0x3a1c0d,.3),-.75+rnd()*.8,.34+rnd()*.1,-.1+rnd()*.8);c.rotation.set(rnd(),rnd()*3,rnd())}mint(g,-.4,.5,-.5)},
nuts(g){bowl(g,0x86c515,0xe9d3a0);oats(g,0xf3e2b6);scatter(g,15,ball(.18),0xa9652c,1.15,.27,[1.35,.55,.75]);scatter(g,11,tor(.14,.07,2.6),0xf3dcae,1.15,.32);scatter(g,24,ball(.08),0x8fae3c,1.25,.34);scatter(g,12,ball(.08),0x5a1f2a,1.2,.34)},
peanut(g){bowl(g,0xd9983c,0xd8a45c);for(let i=1;i<4;i++)add(g,tor(i*.38,.07),M(0xb8742c,.3),0,.17).rotation.x=Math.PI/2;scatter(g,20,ball(.13),0xc98e48,1.2,.24,[1.25,.7,.85]);banana(g,-.8,-.6);mint(g,.5,.45,.4)},
amla(g){glass(g,0xc9d63a,{straw:0xf28c28});slice(g,0xf59a1c,0xffc24a,-.8,1.45,.15);for(let i=0;i<3;i++){const x=-.6+i*.75,z=1.15-Math.abs(i-1)*.25;add(g,ball(.27),M(0xa9cf45,.25),x,-.84,z);for(let k=0;k<3;k++)add(g,tor(.272,.006),M(0xe4f2a8),x,-.84,z).rotation.y=k*1.05}},
abc(g){glass(g,0xa3123f,{straw:0xf5f5f5});const a=add(g,ball(.46),M(0xd8262c,.2),-1.15,-.65,.55);a.scale.y=.92;add(g,cyl(.03,.03,.25,8),M(0x5b3a1a),-1.15,-.18,.55);add(g,ball(.38),M(0x7c1138,.7),1.2,-.74,.35);const c=add(g,new T.ConeGeometry(.2,1.5,20),M(0xf2761d,.55),.35,-.92,1.2);c.rotation.z=1.57;mint(g,-.55,-.9,.0);mint(g,-.4,-.82,1.15)},
ragi(g){add(g,lathe([[0,-.9],[.75,-.9],[1,-.6],[1.08,.7]]),M(0x86c515,.25));add(g,lathe([[1.08,.7],[.98,.72],[.92,-.6],[0,-.78]]),M(0xffffff,.3));add(g,tor(.45,.11),M(0x86c515,.25),1.17,-.05);add(g,cyl(.99,.99,.1),M(0xa9775a,.7),0,.52);add(g,tor(.5,.06),M(0xf3e3d2,.8),0,.575).rotation.x=Math.PI/2;add(g,ball(.2),M(0xf3e3d2,.8),0,.56).scale.y=.2;add(g,lathe([[0,-1.1],[1.4,-1.05],[1.75,-.88],[1.65,-.85],[1.35,-.96],[0,-.95]]),M(0xffffff,.3));scatter(g,0,ball(.1),0,1,0)},
shake(g){glass(g,0x6a3a22,{foam:0xf4e6d3,straw:0x86c515});for(let i=0;i<4;i++)add(g,tor(.55-i*.13,.13),M(0xfff4e4,.7),0,1.12+i*.15).rotation.x=Math.PI/2;for(let i=0;i<7;i++){const c=add(g,box(.14,.07,.14),M(0x3a1c0d,.3),(rnd()-.5)*.8,1.4+rnd()*.25,(rnd()-.5)*.8);c.rotation.set(rnd(),rnd(),rnd())}},
paneer(g){bowl(g,0x2f6d12,0x8fc442);scatter(g,20,ball(.3),0x6fb52a,1.25,.1,[1,.25,.75]);scatter(g,14,box(.3,.28,.3),0xfff3d4,1.05,.34);scatter(g,10,ball(.18),0xe2362c,1.2,.34);scatter(g,9,tor(.19,.05),0x9ed36a,1.15,.38);scatter(g,12,box(.15,.15,.15),0xf2761d,1.2,.34)},
sprouts(g){bowl(g,0x86c515,0xc9d58a);scatter(g,170,ball(.09),0x9dbb45,1.35,.16,[1.2,.8,.9]);scatter(g,70,tor(.13,.025,2.4),0xfbf8e4,1.3,.3);scatter(g,22,box(.17,.17,.17),0xe2362c,1.2,.34);scatter(g,18,box(.14,.1,.14),0x9a3a76,1.2,.36);const l=add(g,cyl(.42,.42,.12,32),M(0xf6dc3a),.95,.52,-.8);l.rotation.set(1,0,-.5)},
kanji(g){add(g,cyl(.9,.9,1.8),M(0x8e1747,.2),0,-.1);add(g,cyl(1,1,2.35,48),M(0xffffff,.05,{transparent:true,opacity:.2,depthWrite:false}),0,.12).castShadow=false;add(g,cyl(.82,.82,.28),M(0x86c515,.35),0,1.42);for(let i=0;i<6;i++){const b=add(g,box(.14,1.2,.14),M(i%2?0xf2761d:0x5c0a2c),Math.cos(i)*.84,-.3+rnd()*.3,Math.sin(i)*.84);b.rotation.z=(rnd()-.5)*.7}},
fruit(g){bowl(g,0xf28c28,0xffd27a);scatter(g,18,box(.32,.28,.32),0xffa51f,1.15,.2);scatter(g,13,ball(.2),0xe2362c,1.2,.34);scatter(g,14,ball(.15),0x7fb62b,1.2,.38);scatter(g,12,ball(.13),0x3d2c6b,1.2,.4);scatter(g,10,box(.24,.2,.24),0xfff0b0,1.1,.4);mint(g,0,.75,0)},
yoghurt(g){bowl(g,0x9ed36a,0xfffdf5);for(let i=1;i<4;i++)add(g,tor(i*.36,.08),M(0xfffdf8,.35),0,.16+(3-i)*.05).rotation.x=Math.PI/2;scatter(g,12,ball(.14),0x4a3480,.9,.32);scatter(g,35,ball(.035),0xd9a441,1.3,.26);mint(g,.1,.55,0)}};
make=id=>{seed=7+id.length*31;const g=new T.Group;D[id](g);return g};
function scene(){const S=new T.Scene;S.add(new T.HemisphereLight(0xffffff,0xd5e8bd,.75));const l=new T.DirectionalLight(0xffffff,.6);l.position.set(-3,7,4);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.radius=4;l.shadow.bias=-.001;S.add(l);
 const f=new T.Mesh(new T.PlaneGeometry(16,16),new T.ShadowMaterial({opacity:.1}));f.rotation.x=-Math.PI/2;f.position.y=-1.15;f.receiveShadow=true;S.add(f);return S}
function renderer(){const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;return r}
const cam=(a,d)=>{const C=new T.PerspectiveCamera(32,a,.1,100);C.position.set(0,d*.5,d*.866);C.lookAt(0,.15,0);return C};
/* still pictures for the cards */
const off=renderer();off.setSize(420,420);const pics={};
[...menu,...teaser].forEach(m=>{const S=scene(),g=make(m[0]);g.rotation.y=-.35;S.add(g);off.render(S,cam(1,7.3));pics[m[0]]=off.domElement.toDataURL()});
off.dispose();off.forceContextLoss();
window.pics=pics;
/* live hero */
const st=$('#stage');R=renderer();R.setPixelRatio(Math.min(devicePixelRatio,2));st.appendChild(R.domElement);
const S=scene();let C,cur,spin=1;
function size(){const w=st.clientWidth,h=st.clientHeight;R.setSize(w,h);C=cam(w/h,Math.max(8,8/(w/h)))}
size();addEventListener('resize',size);
window.show=id=>{if(cur)S.remove(cur);cur=make(id);S.add(cur);cur.children.forEach(o=>{o.userData.y=o.position.y;o.userData.s=o.scale.clone()})};
let drag=null,v=0;
st.onpointerdown=e=>{drag=e.clientX;st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(drag!=null&&cur){v=(e.clientX-drag)*.01;cur.rotation.y+=v;drag=e.clientX}};
st.onpointerup=st.onpointercancel=()=>drag=null;
const back=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2),clamp=t=>Math.max(0,Math.min(1,t));
window.frame3d=(ms,dt,still)=>{if(!cur)return;const t=ms/1000,n=cur.children.length;
 cur.children.forEach((o,i)=>{const base=i<4?i*.06:.4+(i-4)/Math.max(1,n-4)*1.2,k=still?1:clamp((t-base)/.5);
  o.visible=k>0;o.position.y=o.userData.y+(1-back(k))*(i<4?-.6:2.2);o.scale.copy(o.userData.s).multiplyScalar(.3+.7*clamp(k*1.6))});
 if(drag==null){v*=.93;cur.rotation.y+=v+(still?0:dt*.00035)}
 const out=still?0:clamp((ms-3850)/350);cur.scale.setScalar(1-out*.35);cur.position.x=-out*out*5;
 C=cam(st.clientWidth/st.clientHeight,Math.max(8,8/(st.clientWidth/st.clientHeight))*(still?1:1.12-.12*clamp(t/3)));R.render(S,C)};
}
}catch(e){console.warn(e);$('#stage').style.display='none'}

/* ---- page ---- */
const img=(id,alt)=>PHOTOS[id]?\`<img class="photo" src="\${PHOTOS[id]}" alt="\${alt}">\`:window.pics?\`<img src="\${pics[id]}" alt="\${alt}">\`:'';
const DUR=4200,VDUR=7900,hv=$('#hv'),legacyHeroVisible=!$('.hero-compat').hidden,D=()=>menu[idx][0]=='choco'?VDUR:DUR,vsync=()=>{if(!legacyHeroVisible)return;const on=menu[idx][0]=='choco';hv.classList.toggle('on',on);$('#stage').style.visibility=on?'hidden':'visible';if(on&&playing&&!calm){hv.play().catch(()=>{})}else{hv.pause();if(on&&calm)hv.currentTime=7.2}};let idx=0,elapsed=0,last=null,playing=!calm,still=calm;
$('#bars').innerHTML=menu.map(m=>\`<button class="bar" type="button" aria-label="Show \${m[1]}"><span><i></i></span></button>\`).join('');
const fills=$$('.bar i');
function choose(i){idx=(i+menu.length)%menu.length;elapsed=0;const m=menu[idx];window.show&&show(m[0]);
 $('#kind').textContent=\`\${m[2]} · \${idx+1} of \${menu.length}\`;$('#dish').textContent=m[1];$('#about').textContent=m[3];
 const c=$('#cap');c.classList.remove('in');void c.offsetWidth;c.classList.add('in');
 fills.forEach((f,j)=>f.style.transform=\`scaleX(\${j<idx?1:0})\`);if(menu[idx][0]=='choco')hv.currentTime=0;vsync()}
function label(){$('#play').textContent=playing?'Pause':'Play';vsync()}
$$('.bar').forEach((b,i)=>b.onclick=()=>choose(i));
$('#play').onclick=()=>{playing=!playing;if(playing)still=false;label()};
if(legacyHeroVisible){choose(0);label()}
if(legacyHeroVisible){
requestAnimationFrame(function tick(now){const dt=last==null?0:Math.min(now-last,100);last=now;
 if(playing){elapsed+=dt;if(elapsed>=D())choose(idx+1)}
 fills[idx].style.transform=\`scaleX(\${still&&!playing?1:elapsed/D()})\`;
 window.frame3d&&frame3d(elapsed,dt,still);requestAnimationFrame(tick)});
}


const items=[
['Chocolate Oats','Choco Bliss Bowl','Breakfast','🍫','choco'],['Peanut Butter Oats','Peanut Butter Power Nuts Oats','Breakfast','🥜','peanut'],['Strawberry Oats','Creamy & Tasty','Breakfast','🍓'],['Chickpeas Multigrain Toast','','Toast','🥪'],['Paneer Toast','','Toast','🧀'],['Avocado Smoothie Bowl','','Bowl','🥑'],['Spinach Corn Melt Toast','','Toast','🌽'],['Japanese Egg Sando','','Sando','🥚'],['Chicken Keema with Palak Roti','','Breakfast','🍛'],['Peri Peri Sando','','Sando','🌶️'],['Millet Idly with Mint Chutney','','Breakfast','🌿'],['Millet Chia Pudding','','Pudding','🍮'],['Cucumber Poha','','Breakfast','🥒'],['Delicious Pancake','Craving day special','Special','🥞'],['Zero Sugar Apple Pancake','','Breakfast','🍎'],['Spinach Egg Toast','','Toast','🍳'],
['Chocolate Peanut Butter Smoothie','','Smoothie','🥤','shake'],['Yoghurt Ragi Porridge','','Smoothie','🥣','ragi'],['Vanilla Smoothie','','Smoothie','🍦'],['Banana Smoothie','','Smoothie','🍌'],['Carrot Smoothie','','Smoothie','🥕'],
['Amla Citrus Drink','','Juice','🍋','amla'],['Lemon Chia Seeds','','Juice','🍋'],['Coconut Milk','','Juice','🥥'],['ABC Juice','','Juice','🍎','abc'],['Pudding','Sometimes','Juice','🍮'],
['Paneer Salad','','Salad','🥗','paneer'],['Chickpeas Salad','','Salad','🥗'],['Peri Peri Salad','','Salad','🥗'],['Mediterranean Salad','','Salad','🥗'],['Italian Salad','','Salad','🥗']];
const menuImageFiles=[
'2-chocolate-oats.webp','3-peanut-butter-oats.webp','4-strawberry-oats.webp','5-chickpeas-multigrain-toast.webp',
'6-paneer-toast.webp','7-avocado-smoothie-bowl.webp','8-spinach-curd-melt-toast.webp','1-japanese-egg-sando.webp',
'2-chicken-keema-palak-roti.webp','1-peri-peri-sando.webp','2-millet-idly-mint-chutney.webp','3-millet-chia-pudding.webp',
'4-cucumber-poha.webp','5-delicious-pancake.webp','6-zero-sugar-apple-pancake.webp','7-spinach-egg-toast.webp',
'8-chocolate-peanut-smoothie.webp','3-yoghurt-ragi-porridge.webp','4-vanilla-smoothie.webp','5-banana-smoothie.webp',
'6-carrot-smoothie.webp','7-amla-circuit-drink.webp','8-lemon-chia-seed-drink.webp','1-coconut-milk.webp',
'2-abc-juice.webp','3-chia-pudding.webp','4-paneer-salad.webp','5-chickpeas-salad.webp','6-peri-peri-salad.webp',
'7-mediterranean-salad.webp','1-italian-salad.webp'];
const cf=$('#cf');
cf.innerHTML=items.map((m,i)=>\`<button class="cd" type="button" aria-label="\${m[0]}"><div class="menu-card-image"><img data-src="\${PHOTOS[menuImageFiles[i]]}" alt="" loading="lazy" decoding="async"></div><div class="menu-card-overlay"><small>\${m[2]}</small><b>\${m[0]}</b>\${m[1]?\`<span>\${m[1]}</span>\`:''}</div></button>\`).join('');
const cds=$$('.cd');let ci=0,cp=!calm,ct=0;
const menuSection=$('#menu');let menuVisible=false;
function place(){const w=cf.clientWidth,gap=w<600?120:210,n=items.length;cds.forEach((c,i)=>{let d=((i-ci)%n+n)%n;if(d>n/2)d-=n;const a=Math.abs(d);const image=c.querySelector('img[data-src]');if(menuVisible&&a<=3&&image){image.src=image.dataset.src;image.removeAttribute('data-src')}c.style.transform=\`translateX(\${d*gap}px) translateZ(\${-a*110}px) rotateY(\${-Math.sign(d)*Math.min(a,3)*28}deg)\`;c.style.zIndex=50-a;c.style.opacity=a>3?0:1-a*.2;c.style.pointerEvents=a>3?'none':'auto';c.classList.toggle('on',d==0);c.tabIndex=a>3?-1:0})}
const go=d=>{ci=(ci+d+items.length)%items.length;ct=0;place()};
cds.forEach((c,i)=>c.onclick=()=>{let d=i-ci;if(d>items.length/2)d-=items.length;if(d<-items.length/2)d+=items.length;go(d)});
$('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);
const updateCarouselControl=()=>{$('#pp').textContent=cp?'Pause':'Play';$('#pp').setAttribute('aria-label',\`\${cp?'Pause':'Play'} menu carousel\`)};
$('#pp').onclick=()=>{cp=!cp;updateCarouselControl()};updateCarouselControl();
cf.onmouseenter=()=>ct=-1e9;cf.onmouseleave=()=>ct=0;
const carouselTimer=setInterval(()=>{if(menuVisible&&cp&&ct>-1e8&&++ct>=2)go(1)},1300);
window.__jogEatCarouselCancel=()=>clearInterval(carouselTimer);
const resizeCarousel=()=>place();
addEventListener('resize',resizeCarousel);
window.__jogEatMenuResizeCleanup=()=>removeEventListener('resize',resizeCarousel);
if('IntersectionObserver' in window){
 const menuObserver=new IntersectionObserver(entries=>{menuVisible=entries[0].isIntersecting;if(menuVisible)place()},{rootMargin:'200px 0px'});
 menuObserver.observe(menuSection);
 window.__jogEatMenuObserverDisconnect=()=>menuObserver.disconnect();
}else menuVisible=true;
place();
const nut=[[320,10],[380,14],[290,8],[280,12],[320,16],[340,7],[300,11],[330,15],[420,28],[310,12],[220,7],[250,7],[230,5],[360,8],[280,7],[290,16],[350,12],[260,9],[220,6],[210,5],[170,4],[90,1],[60,2],[140,1],[110,2],[200,4],[260,18],[240,11],[220,9],[250,8],[230,7]];
$('#ti').innerHTML=items.map((m,i)=>\`<option value="\${i}">\${m[0]} (\${nut[i][0]} kcal, \${nut[i][1]} g)</option>\`).join('')+'<option value="d">Dates with nuts (120 kcal, 3 g)</option>';
let lg=[];const num=id=>Math.max(0,+$(id).value||0);
function rt(){let k=0,p=0;lg.forEach(x=>{k+=x.k*x.q;p+=x.p*x.q});const gk=num('#gk'),gp=num('#gp');
 $('#tk').textContent=k+' kcal';$('#tp').textContent=p+' g';
 $('#tks').textContent=gk?(k<=gk?\`of \${gk}, \${gk-k} left\`:\`of \${gk}, \${k-gk} over\`):'';$('#tps').textContent=gp?(p<gp?\`of \${gp} g, \${gp-p} g to go\`:\`of \${gp} g, goal reached\`):'';
 const bk=$('#bk'),bp=$('#bp');bk.style.width=(gk?Math.min(100,k/gk*100):0)+'%';bp.style.width=(gp?Math.min(100,p/gp*100):0)+'%';bk.classList.toggle('over',gk&&k>gk);
 $('#tl').innerHTML=lg.map((x,i)=>\`<li><span>\${x.q>1?x.q+' × ':''}\${x.n}</span><span>\${x.k*x.q} kcal · \${x.p*x.q} g <button type="button" data-i="\${i}" aria-label="Remove \${x.n}">✕</button></span></li>\`).join('')||'<li>Nothing logged yet.</li>';
 $$('#tl button').forEach(b=>b.onclick=()=>{lg.splice(+b.dataset.i,1);rt()})}
$('#ta').onclick=()=>{const v=$('#ti').value,q=Math.max(1,Math.round(+$('#tq').value||1));lg.push(v=='d'?{n:'Dates with nuts',k:120,p:3,q}:{n:items[v][0],k:nut[v][0],p:nut[v][1],q});rt()};
$('#cb').onclick=()=>{const n=$('#cn').value.trim();if(!n)return;lg.push({n,k:num('#ck'),p:num('#cp'),q:1});$('#cn').value=$('#ck').value=$('#cp').value='';rt()};
$('#tr').onclick=()=>{lg=[];rt()};$('#gk').oninput=$('#gp').oninput=rt;rt();
/* 3D feel: reveal on scroll, tilt, floating orbs */
const tilt=el=>{el.addEventListener('pointermove',e=>{if(calm||e.pointerType!='mouse')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=\`perspective(900px) rotateY(\${x*12}deg) rotateX(\${-y*10}deg) translateY(-6px)\`});el.addEventListener('pointerleave',()=>el.style.transform='')};
$$('.wc,.tk>div,.enq').forEach(tilt);
const rv=$$('.wc,.enq,.tk,#why h2,#why .lead,#menu h2,#track h2,#join h2');

$('#enq').onsubmit=e=>{e.preventDefault();$('#ok').textContent='Thank you! This is a prototype, so nothing was sent yet. We will wire it to your email or WhatsApp.';e.target.reset()};
`;
