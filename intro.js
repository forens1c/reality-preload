'use strict';
const $=id=>document.getElementById(id), cv=$('screen'), g=cv.getContext('2d',{alpha:false});
const P=['#000000','#ffffff','#68372b','#70a4b2','#6f3d86','#588d43','#352879','#b8c76f','#6f4f25','#433900','#9a6759','#444444','#6c6c6c','#9ad284','#6c5eb5','#959595'];
// Hand-drawn 5x7 pixel alphabet, one 5-bit mask per scanline.
const F={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],'&':[12,18,20,8,21,18,13],'/':[1,1,2,4,8,16,16],':':[0,4,4,0,4,4,0],'.':[0,0,0,0,0,0,4],',':[0,0,0,0,0,4,8],'+':[0,4,4,31,4,4,0],'-':[0,0,0,31,0,0,0],'~':[0,0,0,9,22,0,0],'!':[4,4,4,4,4,0,4],'?':[14,17,1,2,4,0,4],' ':[0,0,0,0,0,0,0]};
const lines=' +++ Greetz to all you lamers, peace! +++ CRACKED BY FORENS1C & CURSOR +++ NO RETAKES SINCE 1980 +++ REALITY.PRG VERIFIED +++ ';
let W=320,H=210,phase='ready', turboFrom=0, introFrom=0, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, frozen=0, pauseFrom=performance.now(), motionOffset=0;
const stars=Array.from({length:105},(_,i)=>[(i*71+i*i*17)%997/997,(i*193+i*i*29)%991/991,i%3]);
const mod=(n,d)=>(n%d+d)%d;
function fill(x,y,w,h,c){g.fillStyle=P[c];g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}
function glyph(ch,x,y,s,c,flip=false){const bits=F[ch.toUpperCase()]||F[' '];for(let j=0;j<7;j++){const col=typeof c==='function'?c(j):c;for(let i=0;i<5;i++)if(bits[j]&(16>>i)) fill(x+i*s,y+(flip?6-j:j)*(flip?1:s),s,flip?1:s,col);}}
function word(str,x,y,s,c){for(let i=0;i<str.length;i++)glyph(str[i],x+i*6*s,y,s,c);}
function center(str,y,s,c){word(str,(W-(str.length*6-1)*s)/2,y,s,c);}
function resize(){const {width,height}=cv.getBoundingClientRect();const block=Math.max(1.3,Math.min(width/248,height/192,3.8));W=Math.max(146,Math.round(width/block));H=Math.max(130,Math.round(height/block));cv.width=W;cv.height=H;}
let logoLimit=null;
function measureLogoSpace(){
 const panel=$('trainer');
 if(panel.hidden){logoLimit=null;return;}
 const c=cv.getBoundingClientRect(),p=panel.getBoundingClientRect();
 logoLimit=c.height>0?Math.max(0,(p.top-c.top)*H/c.height-4):null;
}
const sizeWatcher=new ResizeObserver(()=>{resize();measureLogoSpace();});sizeWatcher.observe($('stage'));
new ResizeObserver(measureLogoSpace).observe($('trainer'));resize();
// Layer flips only at the turnarounds; light foreground passes keep the tag readable.
function sweepRaster(t,beat,limit,front){
 const pal=[[6,14,3],[2,10,7],[5,13,3]], speed=[.32,.27,.39];
 if(limit<12)return;
 g.save();
 g.globalAlpha=front?.23+.14*beat:.78+.20*beat;
 for(let i=0;i<pal.length;i++){
  const p=mod(t*speed[i]+.67*i,2),returning=p>=1;
  if((returning!==(i%2===1))!==front)continue;
  const u=returning?2-p:p;
  const wave=u*u*(3-2*u);
  const thick=front?1:1+Math.floor(beat*1.65),start=2+wave*(limit-3*thick-4);
  for(let r=0;r<3;r++)fill(0,start+r*thick,W,thick,pal[i][r]);
 }
 g.restore();
}
// Original wildstyle outlines, drawn for this logo, not traced from the reference.
const wild={
 F:[[[1,11],[9,9],[30,1],[32,13],[25,19],[15,19],[16,23],[27,19],[26,31],[15,34],[13,50],[0,54],[4,32]],[]],
 O:[[[2,15],[11,4],[25,3],[34,13],[31,39],[22,52],[8,48],[-1,39]],[[[11,21],[14,34],[20,35],[23,18],[16,17]]]],
 T:[[[0,11],[6,1],[34,5],[29,18],[20,17],[18,33],[22,46],[9,54],[6,43],[10,17],[0,22]],[]],
 E:[[[1,12],[12,7],[31,1],[33,13],[26,18],[16,18],[15,23],[26,19],[25,30],[14,34],[13,39],[33,33],[29,45],[8,49],[0,55],[1,36]],[]],
 N:[[[0,52],[3,12],[14,4],[22,25],[24,7],[36,1],[33,44],[23,54],[14,33],[12,47]],[]],
 S:[[[1,13],[14,3],[33,5],[32,16],[22,21],[21,15],[13,17],[12,22],[26,24],[31,30],[27,45],[17,52],[-2,49],[0,37],[9,32],[8,40],[17,41],[20,35],[6,33],[-1,27]],[]],
 '1':[[[1,16],[16,3],[24,2],[22,39],[30,36],[28,49],[5,54],[3,44],[11,41],[12,20],[2,27]],[]],
 C:[[[2,12],[12,4],[31,3],[34,13],[24,22],[23,15],[15,17],[11,27],[12,36],[17,39],[33,32],[29,45],[19,53],[6,48],[-1,37]],[]],
 U:[[[0,10],[13,3],[11,33],[15,39],[21,38],[23,10],[36,2],[32,41],[25,51],[14,54],[4,47],[-1,36]],[]],
 R:[[[1,11],[13,6],[27,2],[34,10],[31,24],[23,30],[37,44],[26,54],[14,38],[12,49],[-1,54]],[[[13,17],[13,25],[22,21],[23,15]]]],
 '&':[[[4,14],[12,4],[25,5],[28,15],[23,23],[20,26],[24,30],[32,22],[36,31],[30,37],[37,43],[28,53],[20,45],[12,51],[1,47],[-1,36],[4,27],[7,24]],[[[13,13],[17,16],[13,20],[11,17]],[[9,33],[7,38],[12,41],[16,37]]]]
};
const skew=[-.14,.05,-.10,.06,-.13,.08,-.14,.085], hop=[2,-3,3,-2,0,-3,3,-2];
function wildPath(ch,x,y,i,dx=0,dy=0){
 const [edge,holes]=wild[ch];const q=skew[i%skew.length];g.beginPath();
 for(const path of [edge,...holes]){for(let v=0;v<path.length;v++){const [px,py]=path[v];const X=x+px+q*(py-25)+dx,Y=y+py+dy;v?g.lineTo(X,Y):g.moveTo(X,Y);}g.closePath();}
}
function wildRow(label,y,s,t){
 const widths=[31,30,31,31,33,30,27,32];let span=0;
 const letters=[...label].map((ch,i)=>{const a={ch,i,x:span,y:hop[i%8]};span+=ch===' '?15:widths[i%8];return a;}).filter(a=>a.ch!==' ');
 g.save();g.translate((W-(span+2)*s)/2,y);g.scale(s,s);g.lineJoin='bevel';g.lineCap='square';
 const path=(a,dx,dy)=>wildPath(a.ch,a.x,a.y,a.i,dx,dy);
 const paint=(fill,stroke,width)=>{g.fillStyle=fill;g.fill('evenodd');if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}};
 for(const a of letters){path(a,7,10);paint('#230626','#a8f333',4.2);}
 for(const a of letters){path(a,0,0);paint('#632a54','#a8f333',4.2);}
 for(let k=9;k>=2;k-=1){
  const c=['#47102c','#52102d','#67132d','#7c172f','#8a2338','#921d34','#79132e','#3a0926'][9-k];
  for(const a of letters){path(a,k*.76,k*1.08);paint(c,null,0);}
 }
 const grad=g.createLinearGradient(0,-3,0,54);
 const v=Math.sin(t*2.1)*.025;
 if(state.god){grad.addColorStop(0,'#ffb1d5');grad.addColorStop(.24,'#ed72ad');grad.addColorStop(.58+v,'#d94d80');grad.addColorStop(.83,'#fa7153');grad.addColorStop(1,'#ffb52e');}
 else{grad.addColorStop(0,'#eaa5ce');grad.addColorStop(.62,'#a64971');grad.addColorStop(1,'#d96746');}
 for(const a of letters){path(a,0,0);paint(grad,'#290d35',1.8);
  g.save();g.clip('evenodd');
  g.fillStyle='rgba(255,214,238,.32)';g.fillRect(a.x+2,a.y+10,29,1.3);g.fillRect(a.x+7,a.y+16,16,1);
  g.strokeStyle='#52dbc5';g.lineWidth=1.65;g.beginPath();g.moveTo(a.x+2,a.y+37);g.lineTo(a.x+14,a.y+30);g.stroke();
  g.fillStyle='#ffbf4a';g.fillRect(a.x+23,a.y+33,2,6);g.restore();
 }
 g.restore();
}
function pixels(t,beat){
 fill(0,0,W,H,6);fill(12,13,W-24,H-26,0);fill(14,15,W-28,1,14);
 for(const [x,y,z] of stars){const xx=mod(x*W-t*[5,11,23][z],W),yy=8+y*(H-16);fill(xx,yy,z===2?2:1,1,[6,14,3][z]);}
 const cap=Math.min(logoLimit??Infinity,H-40);
 const showCaption=cap>=110,captionSpace=showCaption?31:0;
 const top=Math.max(22,Math.min(39,cap*.145));
 const s=Math.max(.05,Math.min(1.75,(W-24)/256,(cap-top-captionSpace)/128));
 sweepRaster(t,beat,cap,false);
 const y=top;
 wildRow('FORENS1C',y,s,t);wildRow('& CURSOR',y+s*60,s*.94,t+.12);
 sweepRaster(t,beat,cap,true);
 if(showCaption){
  center('REALITY // PRELOAD',y+s*124+2,1,1);
  center('RELEASE 27XP72',y+s*124+12,1,7);
  if(state.money==='on')center('CREDITS 999999',y+s*124+22,1,3);
 }
 for(let i=0;i<3;i++){const bx=mod(i*W/3+t*(22-i*3),W),by=state.noclip?mod(t*(11+i*3)+i*H/3,H+12)-6:H*.75+Math.sin(t*2+i*2)*8;glyph('~',bx,by,2,[7,3,13][i]);}
 const f=H-24;fill(0,f-14,W,35,0);fill(0,f-15,W,2,14);fill(0,H-4,W,1,6);
 const stride=12,scroll=t*48,offset=mod(scroll,stride), first=Math.floor(scroll/stride);
 for(let i=-1;i<Math.ceil(W/stride)+1;i++){const k=i+first,x=i*stride-offset,dy=reduced?0:Math.round(Math.sin(k*.67+t*4)*4);const ch=lines[mod(k,lines.length)];glyph(ch,x,f-6+dy,2,7);glyph(ch,x,f+10-dy,2,14,true);}
}
function tick(now){
 if(phase==='turbo'){
  const p=Math.min(100,Math.floor((now-turboFrom)/20));$('progress').value=p;$('pct').textContent=p+'%';
  $('bootText').textContent=p<30?'SEARCHING FOR *':p<81?'LOADING FROM DEVICE 8':'APPLYING 0x0EAF PATCH…';
  if(p===100)enterIntro(now);
 }
 const n=reduced?frozen:now-motionOffset;const t=Math.max(0,(n-introFrom)/1000);
 if(phase==='show'||phase==='patched'){const beat=audioBeat(now);pixels(t,beat);}
 else{fill(0,0,W,H,6);fill(9,11,W-18,H-22,0);if(phase==='turbo'){
  const pos=reduced?0:(now-turboFrom)*.042;
  for(let y=-10;y<H+10;y+=8){const k=mod(Math.floor(y/8+pos/12),4),yy=y+mod(pos,8),c=[6,14,4,3][k];fill(0,yy,W,3,c);}
  fill(12,12,W-24,H-24,6);
 }}
 requestAnimationFrame(tick);
}
let soundWanted=true, audioVersion=0, audioFailed=false;
function audioBeat(now){if(reduced)return 0;if(window.realitySID.playing)return window.realitySID.envelope();return Math.pow(1-mod((now-introFrom)/480,1),2.6);}
function paintAudio(){const on=window.realitySID.playing;$('sound').textContent=audioFailed?'SOUND ERNEUT':on?'SOUND PAUSE':phase==='ready'||phase==='turbo'?'SOUND BEREIT':'SOUND AN';$('sound').setAttribute('aria-pressed',String(on));}
function unlock(){
 if(!soundWanted||document.hidden)return;
 window.realitySID.prepare().catch(()=>{if(soundWanted){audioFailed=true;paintAudio();}});
}
function syncMusic(){
 if(!soundWanted||document.hidden||!(phase==='show'||phase==='patched')){paintAudio();return;}
 const token=++audioVersion;audioFailed=false;
 window.realitySID.play().then(()=>{if(token===audioVersion)paintAudio();}).catch(()=>{if(token===audioVersion){audioFailed=true;paintAudio();message('Audio konnte nicht gestartet werden.');}});
}
function pauseMusic(){++audioVersion;window.realitySID.pause();paintAudio();}
const trainer=$('trainer'),trainerBtn=$('trainerBtn'),consolePanel=$('console'),cmd=$('command'),tbtn=$('tilde');
const state={cheats:1,god:1,money:'on',noclip:0,retakes:true};
let patchTimer;function message(s){$('status').textContent=s;}
function launch(){if(phase!=='ready')return;unlock();phase='turbo';turboFrom=performance.now();$('loadNow').hidden=true;$('meter').hidden=false;$('pct').textContent='0%';message('Lädt.');}
function updateButtons(){
 const active=phase==='patched'||phase==='show',patch=phase==='patched',open=!consolePanel.hidden;
 tbtn.hidden=!patch;trainerBtn.hidden=!patch||open;trainerBtn.textContent=trainer.hidden?'TRAINER AN':'TRAINER AUS';measureLogoSpace();
}
function enterIntro(now){phase='show';introFrom=reduced?frozen:now-motionOffset;$('boot').hidden=true;syncMusic();message('Cracked by forens1c und Cursor.');updateButtons();patchTimer=setTimeout(()=>{if(phase==='show')showPatch();},4300);}
function showPatch(){clearTimeout(patchTimer);phase='patched';trainer.hidden=false;updateButtons();message('Cracked: 0x0EAF patched. Have fun.');}
const flags={retakes:'No Retakes',money:'Money Hack',god:'God Mode',noclip:'Noclip'};
function flag(id){return id==='money'?state.money==='on':!!state[id];}
function renderFlags(){for(const id of Object.keys(flags)){const on=flag(id);$(id).setAttribute('aria-pressed',String(on));$(id).querySelector('b').textContent=on?'Y':'N';}}
function toggleFlag(id){const on=!flag(id);state[id]=id==='money'?(on?'on':'off'):id==='retakes'?on:Number(on);renderFlags();message(flags[id]+' '+(on?'Y':'N'));}
for(const id of Object.keys(flags))$(id).onclick=()=>toggleFlag(id);
$('stock').onclick=()=>message('Stock Reality bleibt aus.');
trainerBtn.onclick=()=>{trainer.hidden=!trainer.hidden;updateButtons();};
let restoreTrainer=true;
function values(){ $('values').textContent='sv_cheats '+state.cheats+'\nGod '+state.god+'\nMoney Hack '+state.money+'\nnoclip '+state.noclip; }
function closeConsole(focus=true){if(consolePanel.hidden)return;consolePanel.hidden=true;tbtn.setAttribute('aria-expanded','false');trainer.hidden=!restoreTrainer||phase!=='patched';updateButtons();if(focus)tbtn.focus();}
function showConsole(){if(phase!=='patched')return;if(!consolePanel.hidden){closeConsole();return;}restoreTrainer=!trainer.hidden;trainer.hidden=true;consolePanel.hidden=false;$('reply').textContent='TYPE HELP FOR COMMANDS.';tbtn.setAttribute('aria-expanded','true');values();updateButtons();}
tbtn.onclick=showConsole;$('close').onclick=()=>closeConsole();
$('cmdForm').onsubmit=e=>{e.preventDefault();const p=cmd.value.trim().toLowerCase().replace(/\s+/g,' ');cmd.value='';if(!p)return;let m;
 if(p==='help'){$('reply').textContent='sv_cheats 0/1 · god 0/1 · money hack on/off · noclip 0/1 · exit';return;}
 if(p==='exit'){closeConsole();return;}
 if(m=/^sv_cheats ([01])$/.exec(p))state.cheats=+m[1];else if(m=/^god(?: mode)? ([01])$/.exec(p))state.god=+m[1];else if(m=/^money(?: hack)? (on|off)$/.exec(p))state.money=m[1];else if(m=/^noclip ([01])$/.exec(p))state.noclip=+m[1];else if(p==='noclip')state.noclip=1-state.noclip;else{$('reply').textContent='UNKNOWN COMMAND.';return;}
 renderFlags();values();$('reply').textContent='OK.';
};
$('loadNow').onclick=launch;
document.addEventListener('keydown',e=>{if(e.repeat||e.isComposing)return;
 if(e.key==='Escape'){closeConsole();return;}
 if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 if(e.key==='~'||e.code==='Backquote'){if(phase==='show')showPatch();showConsole();return;}
 if(e.code==='Space'&&consolePanel.hidden){if(e.target?.tagName==='BUTTON')return;e.preventDefault();if(phase==='ready')launch();else if(phase==='show')showPatch();else if(phase==='patched')trainerBtn.click();return;}
});
$('sound').onclick=()=>{
 if(phase==='ready'){soundWanted=true;launch();return;}
 if(window.realitySID.playing||(phase==='turbo'&&soundWanted)){soundWanted=false;pauseMusic();return;}
 soundWanted=true;audioFailed=false;
 if(phase==='turbo')unlock();else syncMusic();
};
function setPauseLabel(){$('motion').textContent=reduced?'BILD WEITER':'BILD PAUSE';$('motion').setAttribute('aria-pressed',String(reduced));}
frozen=pauseFrom;
$('motion').onclick=()=>{const now=performance.now();if(!reduced){frozen=now-motionOffset;pauseFrom=now;}else motionOffset+=now-pauseFrom;reduced=!reduced;setPauseLabel();};setPauseLabel();
$('full').onclick=()=>{const r=document.documentElement;const f=r.requestFullscreen||r.webkitRequestFullscreen;if(!f){message('Die Seite füllt die verfügbare Fläche.');return;}try{(document.fullscreenElement?document.exitFullscreen():f.call(r))?.catch(()=>{});}catch{}};
document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'VOLLBILD AUS':'VOLLBILD';});
paintAudio();
requestAnimationFrame(tick);
