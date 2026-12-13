(() => {
'use strict';
const $ = (selector, parent=document) => parent.querySelector(selector);
const all = (selector, parent=document) => [...parent.querySelectorAll(selector)];
const home = $('#home');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width: 800px)');
const clamp = n => Math.max(0, Math.min(1,n));
const ease = t => t*t*(3-2*t);

// The eight objects share the original high-resolution photograph. Each has its
// own vector aperture, pivot point and trajectory, including the cut-out holes.
const objects = [
 ['bag','173 12 314 348','M180 187Q183 48 251 24Q310 -4 381 85L385 84 404 107Q424 118 428 140L459 185Q517 257 432 279L273 350Q250 359 231 351Q188 348 190 279L180 222ZM195 188L199 230Q254 227 301 210L304 206 332 194 341 197 393 161 391 129 398 121 369 93 367 88Q286 -6 229 46Q196 85 195 173ZM402 113L398 115 403 124 414 127Z M183 196L184 216 193 214 192 193Z M405 142L402 155 418 144Z',-1,0],
 ['lip','602 26 146 204','M605 196L645 133 650 124 656 125 687 72 693 74Q718 23 745 29Q745 59 721 90L725 95 695 148 696 152 689 167 692 170 659 227Z',-1,3],
 ['fruit','930 9 175 191','M972 122Q975 56 985 35L982 27 995 11 1010 26 1009 32Q1031 66 1049 104Q1092 79 1100 130C1103 173 1053 202 1019 153C1006 208 951 211 935 163Q928 113 972 122ZM978 120Q1005 112 1016 133Q1019 112 1043 106Q1036 74 1003 36L995 32Q977 63 978 120Z',1,5],
 ['coffee','1279 12 225 322','M1333 112Q1314 96 1337 84Q1356 78 1423 106L1471 16 1481 21 1434 112Q1511 150 1498 183L1482 186 1381 327Q1369 337 1317 315Q1276 291 1282 278Z',1,1],
 ['paint','0 354 335 290','M17 502Q22 442 85 408L74 400 78 388Q54 374 75 362L87 370 106 357 136 385Q207 372 282 411L300 386 307 390 290 417 302 425 325 402 328 405 306 430C359 486 321 550 278 548Q244 547 234 574Q218 630 141 624L121 642 133 623 115 636 124 621Q50 596 31 553L24 553 5 506ZM250 508C255 480 306 481 299 510C296 536 243 533 250 508Z',-1,6],
 ['shades','1304 340 344 219','M1311 497Q1371 409 1442 421L1472 406Q1507 340 1596 344Q1634 350 1586 408L1640 424Q1649 439 1633 437L1579 413Q1524 455 1482 431L1454 444Q1456 496 1369 514L1359 550Q1346 566 1353 542L1362 514 1319 513Z M1455 431L1476 424Q1464 417 1455 431Z',1,2],
 ['camera','163 652 292 251','M168 766Q162 745 180 737L209 726 219 717 245 708 251 709 378 658Q406 651 412 680L419 687 420 700 449 790Q456 809 437 818L248 898Q217 905 210 875Z',-1,4],
 ['boot','1159 550 358 386','M1162 867C1163 844 1222 874 1256 848Q1322 771 1413 558Q1420 543 1493 584Q1518 599 1513 607Q1467 702 1410 779C1394 800 1414 841 1390 859Q1364 885 1348 932L1340 930Q1366 873 1358 867Q1334 860 1292 900Q1274 918 1238 903Z',1,7]
];
const propLayer=$('.props');
if (!propLayer.children.length) for (const [name,view,d,dir,delay] of objects) {
 const part = document.createElement('div');
 part.className='object '+name;
 part.style.cssText='--dir:'+dir+';--delay:'+delay*68+'ms;--phase:-'+(delay*.87)+'s;--duration:'+(4.6+(delay%4)*.67)+'s';
 part.innerHTML='<div class="float"><div class="cut"><svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" focusable="false"><defs><clipPath id="mask-'+name+'"><path clip-rule="evenodd" d="'+d+'"/></clipPath></defs><image href="clouds.jpg" width="1672" height="941" clip-path="url(#mask-'+name+')"/></svg></div></div>';
 propLayer.append(part);
}
home.classList.add('layered');
if (!document.querySelector('.desk')) {
const desktop=document.createElement('div');
desktop.className='desk';
desktop.setAttribute('aria-hidden','true');
for (const obj of ['shades','coffee','camera']){
 const cutout=$('.'+obj,propLayer).cloneNode(true);
 $('clipPath',cutout).id='desk-'+obj;
 $('image',cutout).setAttribute('clip-path','url(#desk-'+obj+')');
 desktop.append(cutout);
}
$('.book').after(desktop);
}

const pins=all('.pins li'), badgeList=$('.pins');
let firstAppearance=0;
const sheet=$('.chapters'), kit=$('#kit'), slot=$('.slot'), row=$('.brand-row'), landing=$('.landing');
const showName=(chosen)=>{
 for(const pin of pins){
  const on=pin===chosen && !pin.classList.contains('active');
  pin.classList.toggle('active',on);
  $('button',pin).setAttribute('aria-pressed',String(on));
 }
};
document.addEventListener('click',ev=>{
 const pin=ev.target.closest('.pins li');
 showName(pin);
 if(pin&&!motion.matches) $('.pin',pin).animate([{scale:'1'},{scale:'1.16',offset:.46},{scale:'1'}],{duration:360,easing:'ease-out'});
});
let watch,reset,coverWatch;
let gap=0,lastPosition=-1,scheduled=false;
const flow=()=>{
 scheduled=false;
 if(!sheet.classList.contains('moving'))return;
 const y=kit.getBoundingClientRect().top;
 // Keep the pins on the notebook until the new spread begins to fill the screen.
 const position=clamp((innerHeight*.84-y) / (innerHeight*.48));
 if(position===lastPosition)return;
 lastPosition=position;
 const flight=ease(position);
 if(position<.2)badgeList.classList.remove('arrived');
 if(position>.92 && firstAppearance && performance.now()-firstAppearance>1100 && y>0)badgeList.classList.add('arrived');
 row.style.setProperty('--travel',((flight-1)*gap).toFixed(2)+'px');
 row.style.setProperty('--stripe',(.92*(1-ease(clamp((position-.3)*3)))).toFixed(3));
 kit.style.setProperty('--heading',ease(clamp((position-.76)/.225)).toFixed(3));
 for (let i=0;i<pins.length;i++){
   const arc=Math.sin(Math.PI*position)*Math.cos(i*.68+position*4.2);
   pins[i].style.setProperty('--bounce',(arc*Math.min(gap*.079,24)).toFixed(1)+'px');
 }
};
function measure(){
 if(!sheet.classList.contains('moving'))return;
 gap=slot.getBoundingClientRect().top-landing.getBoundingClientRect().top-(landing.offsetHeight-slot.offsetHeight)/2;
 lastPosition=-1;flow();
}
function onScroll(){
 if(!scheduled&&!motion.matches){scheduled=true;requestAnimationFrame(flow)}
}
addEventListener('scroll',onScroll,{passive:true});
if ('ResizeObserver' in window){
 const resize=new ResizeObserver(measure);
 [landing,kit,slot,sheet,home].forEach(el=>resize.observe(el));
}
addEventListener('resize',measure);
document.fonts.ready.then(measure);

// Entrance effects replay once a whole item has left the viewport.
// The second observer provides a margin to prevent flicker around the edges.
function choreograph(){
 watch?.disconnect();reset?.disconnect();coverWatch?.disconnect();
 all('.enter').forEach(item=>item.classList.remove('enter','seen'));
 const active=!motion.matches && 'IntersectionObserver' in window;
 sheet.classList.toggle('moving',active);
 if(!active)return;
 measure();
 coverWatch=new IntersectionObserver(([entry])=>home.classList.toggle('away',!entry.isIntersecting));
 coverWatch.observe(home);
 watch=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.isIntersecting){
   if(item.target===pins[0] && !item.target.classList.contains('seen'))firstAppearance=performance.now();
   item.target.classList.add('seen');
  }
 },{rootMargin:'0px 0px -2% 0px',threshold:.01});
 reset=new IntersectionObserver(entries=>{
  for(const item of entries)if(!item.isIntersecting)item.target.classList.remove('seen');
 },{rootMargin:'13% 0px 13% 0px'});
 function cue(sel,kind='lift',first=0,step=0,time=610){
  all(sel).forEach((el,i)=>{
   el.style.setProperty('--kind',kind);
   el.style.setProperty('--time',time+'ms');
   el.style.setProperty('--wait',(first+step*i)+'ms');
   el.classList.add('enter');watch.observe(el);reset.observe(el);
  });
 }
 cue('.desk .object','drop-card',130,160,770);
 cue('.bio','sheet-in',0,0,650);
 cue('.bio h2','write-on',110,0,800);
 cue('.bio p','lift',180,96);
 cue('.bio .hand','write-on',410,0,900);
 cue('.snap','drop-card',80,210,740);
 cue('.sticker','snap-in',260);
 cue('.brand-row .hand','write-on',0,0,520);
 cue('.pins li','badge',40,89,535);
 cue('.tin','sheet-in',20,mobile.matches?0:130,620);
 cue('.partners h2','snap-in',40,0,620);
 cue('.credit','lift',110,96,550);
 cue('.lace','sheet-in',40);
 cue('.screen','drop-card',140);
 cue('.profile','snap-in',270);
 cue('.grid a','badge',240,58,470);
 cue('.feed h2','write-on',40,0,780);
 cue('.feed p','lift',180);
 cue('.rack a','fan',65,110,630);
 cue('.tray','roll-in',50,0,1030);
 cue('footer h2','snap-in',0,0,740);
 cue('footer p','lift',100);
 cue('footer .hand','write-on',210,0,990);
 cue('footer nav','lift',250);
}
choreograph();

// Optional hands-free motion. Native scrolling is never hijacked.
const play=$('.play-tour'), controls=$('.transport'), pause=$('.pause'), close=$('.exit');
let playing=false,paused=false,timeline=[],current=0,elapsed=0,lastTime=0,frame=0;
const buildTimeline=()=>{
 const maxY=document.documentElement.scrollHeight-innerHeight;
 const list=[{y:0,dwell:700}];
 function dwellAt(y,dwell){
  y=Math.max(0,Math.min(y,maxY));
  if(y-list.at(-1).y<innerHeight*.11){list.at(-1).dwell=Math.max(dwell,list.at(-1).dwell);return}
  list.push({y,dwell});
 }
 function scene(el,dwell,align=.48){
  const r=el.getBoundingClientRect();
  const top=Math.max(0,r.top+scrollY);
  if(r.height<innerHeight*1.08){dwellAt(top-(innerHeight-r.height)*align,dwell)}
  else{
   dwellAt(top,dwell*.65);
   const extra=r.height-innerHeight, count=Math.ceil(extra/(innerHeight*.8));
   for(let i=1;i<=count;i++)dwellAt(top+extra*i/count,i===count?dwell*.78:940);
  }
 }
 scene($('.journal'),2650);
 if(mobile.matches){
  dwellAt(scrollY+kit.getBoundingClientRect().top,1840);
  for(const tin of all('.tin'))scene(tin,1370);
  scene($('.partners'),2540);scene($('.case'),1770);
 }else{
  scene(kit,2480);
  scene($('#work'),3010);
 }
 scene($('#reels'),2420);
 dwellAt(maxY,1720);
 list.forEach((entry,i)=>{
  entry.travel=i===0?0:Math.min(1400,Math.max(820,(entry.y-list[i-1].y)/innerHeight*1020));
 });
 return list;
};
function endTour(){
 if(!playing)return;
 playing=false;paused=false;cancelAnimationFrame(frame);
 document.documentElement.classList.remove('touring');
 controls.hidden=true;
}
function tick(now){
 if(!playing||paused)return;
 if(lastTime)elapsed+=Math.min(80,now-lastTime);
 lastTime=now;
 const target=timeline[current];
 if(elapsed<target.travel){
  const start=timeline[current-1].y;
  scrollTo(0,start+(target.y-start)*ease(clamp(elapsed/target.travel)));
 }else{
  if(Math.abs(scrollY-target.y)>1)scrollTo(0,target.y);
  if(elapsed>=target.travel+target.dwell){
   elapsed=0;current++;
   if(current>=timeline.length){endTour();return}
  }
 }
 frame=requestAnimationFrame(tick);
}
function setPause(value){
 paused=value;controls.classList.toggle('paused',paused);
 const title=(paused?'Resume':'Pause')+' portfolio';
 pause.title=title;pause.setAttribute('aria-label',title);
 cancelAnimationFrame(frame);
 if(!paused){lastTime=0;frame=requestAnimationFrame(tick)}
}
play.hidden=motion.matches;
play.addEventListener('click',()=>{
 if(playing||motion.matches)return;
 document.documentElement.classList.add('touring');
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 scrollTo(0,0);
 timeline=buildTimeline();elapsed=0;current=0;playing=true;
 controls.hidden=false;setPause(false);
 if(play.matches(':focus-visible'))pause.focus({preventScroll:true});
});
pause.addEventListener('click',()=>setPause(!paused));
close.addEventListener('click',endTour);
addEventListener('keydown',e=>{
 if(e.key==='Escape')showName(null);
 if(!playing)return;
 if(e.key===' '&&!e.target.closest('button,a')){e.preventDefault();setPause(!paused)}
 if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape','Tab'].includes(e.key))endTour();
});
addEventListener('wheel',endTour,{passive:true});
addEventListener('touchmove',endTour,{passive:true});
addEventListener('pointerdown',e=>{if(!controls.contains(e.target))endTour()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)setPause(true)});
motion.addEventListener('change',()=>{endTour();play.hidden=motion.matches;choreograph()});
mobile.addEventListener('change',()=>{endTour();choreograph()});
addEventListener('orientationchange',endTour);
})();
