'use strict';
const $=id=>document.getElementById(id), cv=$('screen'), g=cv.getContext('2d',{alpha:false});
const P=['#000000','#ffffff','#68372b','#70a4b2','#6f3d86','#588d43','#352879','#b8c76f','#6f4f25','#433900','#9a6759','#444444','#6c6c6c','#9ad284','#6c5eb5','#959595'];
// Hand-drawn 5x7 pixel alphabet, one 5-bit mask per scanline.
const F={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],'&':[12,18,20,8,21,18,13],'/':[1,1,2,4,8,16,16],':':[0,4,4,0,4,4,0],'.':[0,0,0,0,0,0,4],'+':[0,4,4,31,4,4,0],'-':[0,0,0,31,0,0,0],'~':[0,0,0,9,22,0,0],'!':[4,4,4,4,4,0,4],'?':[14,17,1,2,4,0,4],' ':[0,0,0,0,0,0,0]};
const lines=' +++ GREETZ TO THE HAMSTER +++ CRACKED BY AUTOMAN & CURSOR +++ NO RETAKES SINCE 1987 +++ LAME REALITY CREW: YOUR DISK IS STILL LOADING +++ POMMES.EXE VERIFIED +++ THE HAMSTER KNOWS THE RELEASE NUMBER +++ ';
let W=320,H=210,phase='ready', turboFrom=0, introFrom=0, beforeHamster='show', reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, frozen=0, pauseFrom=performance.now(), motionOffset=0;
const stars=Array.from({length:105},(_,i)=>[(i*71+i*i*17)%997/997,(i*193+i*i*29)%991/991,i%3]);
const mod=(n,d)=>(n%d+d)%d;
function fill(x,y,w,h,c){g.fillStyle=P[c];g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}
function glyph(ch,x,y,s,c,flip=false){const bits=F[ch]||F[' '];for(let j=0;j<7;j++){const col=typeof c==='function'?c(j):c;for(let i=0;i<5;i++)if(bits[j]&(16>>i)) fill(x+i*s,y+(flip?6-j:j)*(flip?1:s),s,flip?1:s,col);}}
function word(str,x,y,s,c){for(let i=0;i<str.length;i++)glyph(str[i],x+i*6*s,y,s,c);}
function center(str,y,s,c){word(str,(W-(str.length*6-1)*s)/2,y,s,c);}
function resize(){const {width,height}=cv.getBoundingClientRect();const block=Math.max(1.3,Math.min(width/248,height/192,3.8));W=Math.max(146,Math.round(width/block));H=Math.max(130,Math.round(height/block));cv.width=W;cv.height=H;}
new ResizeObserver(resize).observe($('stage'));resize();
function bars(t,beat,fore){
 const spans=[.25,.40,.56,.67];for(let n=0;n<4;n++){const orbit=Math.sin(t*.92+n*1.78);if((Math.cos(t*.92+n*1.78)>0)!==fore)continue;
 const y=H*(spans[n]+orbit*.14);const pal=[[6,14,3,14,6],[4,2,10,2,4],[6,14,12,14,6],[5,3,13,3,5]][n];
 const fat=1+Math.floor(beat*2);for(let r=0;r<5;r++)fill(0,y+r*fat,W,fat,fore&&r===2?pal[1]:pal[r]);
 }
}
function pixels(t,beat){
 fill(0,0,W,H,6);fill(12,13,W-24,H-26,0);fill(14,15,W-28,1,14);
 for(const [x,y,z] of stars){const xx=mod(x*W-t*[5,11,23][z],W),yy=8+y*(H-16);fill(xx,yy,z===2?2:1,1,[6,14,3][z]);}
 bars(t,beat,false);
 const y=Math.max(26,H*.28), s=Math.max(1,Math.min(5,Math.floor((W-14)/50),Math.floor(H/55)));
 const gradient=[1,7,10,4,14,3,13,3];const line=k=>gradient[mod(k-Math.floor(t*9),8)];
 center('CASA CAUSALIS PRESENTS',20,1,13);
 for(const [str,yy] of [['AUTOMAN',y],['& CURSOR',y+s*9]]){center(str,yy+2+s,s,0);center(str,yy+s,s,6);center(str,yy,s,line);}
 bars(t,beat,true);
 center('REALITY // PRELOAD',y+s*18+1,1,1);
 center('RELEASE 27XP72',y+s*18+11,1,7);
 for(let i=0;i<3;i++){const bx=mod(i*W/3+t*(22-i*3),W),by=H*.75+Math.sin(t*2+i*2)*8;glyph('~',bx,by,2,[7,3,13][i]);}
 const f=H-24;fill(0,f-14,W,35,0);fill(0,f-15,W,2,14);fill(0,H-4,W,1,6);
 const stride=12,scroll=t*48,offset=mod(scroll,stride), first=Math.floor(scroll/stride);
 for(let i=-1;i<Math.ceil(W/stride)+1;i++){const k=i+first,x=i*stride-offset,dy=reduced?0:Math.round(Math.sin(k*.67+t*4)*4);const ch=lines[mod(k,lines.length)];glyph(ch,x,f-6+dy,2,7);glyph(ch,x,f+10-dy,2,14,true);}
}
const hamster=['...CC.....CC...','..CRRC...CRRC..','..CRCCCCCCCRC..','...CCCCCCCCC...','..CCWCCCCWCCC..','.CCCKCCCCKCCCC.','.CCCWWRRWWCCCC.','.CCWWWWWWWWCCC.','...CWWWWWWC....','....CCCCC......','...CC...CC.....'];
function ham(t){
 fill(0,0,W,H,0);fill(10,11,W-20,H-22,6);
 for(let i=0;i<33;i++)fill(mod(i*43+t*8,W),mod(i*29,H),1,1,i%3===0?13:14);
 center('SECRET SIDE B',20,1,7);const z=Math.max(2,Math.min(6,Math.floor(H/46))), hx=(W-15*z)/2,hy=H*.40+Math.round(Math.sin(t*4)*4);
 for(let j=0;j<hamster.length;j++)for(let i=0;i<15;i++){const p={C:8,R:10,W:7,K:0}[hamster[j][i]];if(p!==undefined)fill(hx+i*z,hy+j*z,z,z,p);}
 center('HAMSTER DISK CLUB',H*.82,Math.max(1,Math.min(2,Math.floor(W/115))),13);center('NO POMMES WERE HARMED',H*.90,1,3);
}
function tick(now){
 if(phase==='turbo'){
  const p=Math.min(100,Math.floor((now-turboFrom)/20));$('progress').value=p;$('pct').textContent=p+'%';
  $('bootText').textContent=p<30?'SEARCHING FOR *':p<81?'LOADING FROM DEVICE 8':'APPLYING 0x0EAF PATCH…';
  if(p===100)enterIntro(now);
 }
 const n=reduced?frozen:now-motionOffset;const t=Math.max(0,(n-introFrom)/1000);
 if(phase==='show'||phase==='patched'){const beat=audioBeat(now);pixels(t,beat);}
 else if(phase==='hamster')ham(t);
 else{fill(0,0,W,H,6);fill(9,11,W-18,H-22,0);if(phase==='turbo'){
  const pos=reduced?0:(now-turboFrom)*.042;
  for(let y=-10;y<H+10;y+=8){const k=mod(Math.floor(y/8+pos/12),4),yy=y+mod(pos,8),c=[6,14,4,3][k];fill(0,yy,W,3,c);}
  fill(12,12,W-24,H-24,6);
 }}
 requestAnimationFrame(tick);
}
// Original note sequences, chip-like pulse/triangle/noise, no samples or external assets.
const motifs=[[76,0,79,81,0,79,76,0,74,76,0,72,0,74,76,0],[77,0,81,84,0,81,79,0,76,77,0,74,0,76,77,0],[72,0,76,79,0,76,74,0,72,74,0,67,0,71,72,0],[74,0,77,81,0,77,76,0,74,77,0,83,0,81,79,0],[76,0,79,84,0,83,79,0,76,81,0,79,0,76,74,0],[77,0,81,86,0,84,81,0,79,81,0,77,0,76,74,0],[76,0,79,84,0,86,84,0,79,76,0,74,0,72,71,0],[74,0,77,81,0,79,77,0,76,74,0,71,0,74,79,0]];
const side=[[74,0,81,0,78,76,0,81,83,0,81,0,76,78,0,0],[71,0,76,0,79,81,0,79,74,0,76,0,73,71,0,0],[69,0,76,0,81,78,0,76,74,0,73,0,76,81,0,0],[78,0,76,0,73,74,0,78,81,0,79,0,76,73,0,0]];
const roots=[45,41,48,43], harmonies=[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]], sideR=[50,47,45,43],sideH=[[62,66,69],[59,62,66],[57,61,64],[55,59,62]];
let ctx,mix,sweep,noise,bus,timer,next,step,epoch,beatLen=.4,soundWanted=true,selected=null;
let unlockId=0;
function setup(){
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();
 sweep=ctx.createBiquadFilter();sweep.type='lowpass';sweep.Q.value=.8;sweep.frequency.value=2700;mix=ctx.createGain();mix.gain.value=.45;sweep.connect(mix);mix.connect(ctx.destination);
 noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.14),ctx.sampleRate);const data=noise.getChannelData(0);let seed=27072;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}
}
function voice(t,n,type,d,v,end){const o=ctx.createOscillator(),a=ctx.createGain(),f=440*2**((n-69)/12);o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d*.8);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.004);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(bus);o.start(t);o.stop(t+d+.005);}
function hat(t,d,v){const s=ctx.createBufferSource(),a=ctx.createGain(),h=ctx.createBiquadFilter();s.buffer=noise;h.type='highpass';h.frequency.value=1600;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(h);h.connect(a);a.connect(bus);s.start(t);s.stop(t+d);}
const song=()=>phase==='hamster'?'side':phase==='show'||phase==='patched'?'main':null;
function audioBeat(now){if(reduced)return 0;const b=selected==='main'&&ctx?.state==='running'?(ctx.currentTime-epoch)/beatLen:((now-introFrom)/1000)/.4;return Math.pow(1-mod(b,1),2.6);}
function playStep(t,j){
 const ts=beatLen/4,p=j%16,part=selected==='side',ms=part?side:motifs,b=Math.floor(j/16)%ms.length,which=b%4,n=ms[b][p],r=(part?sideR:roots)[which],ch=(part?sideH:harmonies)[which];
 if(p%2===0)sweep.frequency.setTargetAtTime(1150+2450*(.5+.5*Math.sin(j/16*Math.PI/2)),t,.048);
 if(n)voice(t,n,part?'triangle':'square',ts*(p===0?1.75:1.28),part?.26:.105);
 if(!part)for(let k=0;k<2;k++)voice(t+k*ts/2,ch[(p*2+k+(p>>2))%ch.length]+(p%8===7?12:0),'square',ts*.40,k?.025:.043);
 else if(p%2===0)voice(t,ch[(p>>1)%ch.length]+12,'square',ts*.75,.043);
 if([0,2,4,7,8,10,12,15].includes(p))voice(t,r+([7,15].includes(p)?12:0),'triangle',ts*1.72,.26);
 if(p%4===0)voice(t,42,'sine',.10,part?.19:.37,47);
 if(p===4||p===12)hat(t,.079,.102);else if(p%2===0)hat(t,.029,.035);
}
function sched(){if(!selected)return;const now=ctx.currentTime;if(next<now-.06){const k=Math.max(step,Math.ceil((now+.015-epoch)/(beatLen/4)));step=k;next=epoch+k*(beatLen/4);}while(next<now+.12){playStep(next,step++);next+=beatLen/4;}}
function paintAudio(){$('sound').textContent=selected?'SOUND AUS':soundWanted?'SOUND AUTO':'SOUND AN';$('sound').setAttribute('aria-pressed',String(soundWanted));}
function stopMusic(){clearInterval(timer);timer=null;if(bus){const old=bus;bus=null;old.gain.setTargetAtTime(0,ctx.currentTime,.008);setTimeout(()=>old.disconnect(),160);}selected=null;paintAudio();}
function syncMusic(){
 const s=song();if(!soundWanted||document.hidden||!s||ctx?.state!=='running'){if(selected)stopMusic();return;}
 if(s===selected)return;
 if(selected)stopMusic();selected=s;beatLen=s==='side'?60/126:.4;bus=ctx.createGain();bus.connect(sweep);step=0;epoch=next=ctx.currentTime+.012;sched();timer=setInterval(sched,25);paintAudio();
}
function unlock(){
 if(!soundWanted||document.hidden)return;
 try{if(!ctx)setup();if(!ctx)return;if(ctx.state==='running'){syncMusic();return;}
 const id=++unlockId;ctx.resume().then(()=>{if(id===unlockId)syncMusic();}).catch(()=>{});
 }catch{ $('status').textContent='Audio nicht verfügbar.'; }
}
const trainer=$('trainer'),trainerBtn=$('trainerBtn'),consolePanel=$('console'),cmd=$('command'),tbtn=$('tilde');
const state={cheats:1,god:1,money:'on',fries:true,retakes:true};
let patchTimer;function message(s){$('status').textContent=s;}
function launch(){if(phase!=='ready')return;unlock();phase='turbo';turboFrom=performance.now();$('loadNow').hidden=true;$('meter').hidden=false;$('pct').textContent='0%';message('Lädt.');}
function updateButtons(){
 const active=phase==='patched'||phase==='show',patch=phase==='patched',open=!consolePanel.hidden;
 tbtn.hidden=!patch;trainerBtn.hidden=!patch||open;$('back').hidden=phase!=='hamster';trainerBtn.textContent=trainer.hidden?'TRAINER AN':'TRAINER AUS';
}
function enterIntro(now){phase='show';introFrom=reduced?frozen:now-motionOffset;$('boot').hidden=true;syncMusic();message('Cracked by Automan und Cursor.');updateButtons();patchTimer=setTimeout(()=>{if(phase==='show')showPatch();},4300);}
function showPatch(){clearTimeout(patchTimer);phase='patched';trainer.hidden=false;updateButtons();message('Cracked: 0x0EAF patched. Have fun.');}
function renderFlags(){for(const id of ['fries','retakes']){const on=state[id];$(id).setAttribute('aria-pressed',String(on));$(id).querySelector('b').textContent=on?'Y':'N';}}
function toggleFlag(id){state[id]=!state[id];renderFlags();message((id==='fries'?'Unlimited Pommes ':'No Retakes ')+(state[id]?'Y':'N'));}
$('fries').onclick=()=>toggleFlag('fries');$('retakes').onclick=()=>toggleFlag('retakes');$('stock').onclick=()=>message('Stock Reality bleibt aus.');
trainerBtn.onclick=()=>{trainer.hidden=!trainer.hidden;updateButtons();};
let restoreTrainer=true;
function values(){ $('values').textContent='sv_cheats '+state.cheats+'\nGod '+state.god+'\nMoney Hack '+state.money; }
function closeConsole(focus=true){if(consolePanel.hidden)return;consolePanel.hidden=true;tbtn.setAttribute('aria-expanded','false');trainer.hidden=!restoreTrainer||phase!=='patched';updateButtons();if(focus)tbtn.focus();}
function showConsole(){if(phase!=='patched')return;if(!consolePanel.hidden){closeConsole();return;}restoreTrainer=!trainer.hidden;trainer.hidden=true;consolePanel.hidden=false;$('reply').textContent='TYPE HELP FOR COMMANDS.';tbtn.setAttribute('aria-expanded','true');values();updateButtons();}
tbtn.onclick=showConsole;$('close').onclick=()=>closeConsole();
$('cmdForm').onsubmit=e=>{e.preventDefault();const p=cmd.value.trim().toLowerCase().replace(/\s+/g,' ');cmd.value='';if(!p)return;let m;
 if(p==='help'){$('reply').textContent='sv_cheats 0/1 · god 0/1 · money hack on/off · exit';return;}
 if(p==='exit'){closeConsole();return;}
 if(m=/^sv_cheats ([01])$/.exec(p))state.cheats=+m[1];else if(m=/^god ([01])$/.exec(p))state.god=+m[1];else if(m=/^money(?: hack)? (on|off)$/.exec(p))state.money=m[1];else{$('reply').textContent='UNKNOWN COMMAND.';return;}
 values();$('reply').textContent='OK.';
};
let code='';
function openSide(){if(phase!=='show'&&phase!=='patched')return;clearTimeout(patchTimer);closeConsole(false);beforeHamster=phase;phase='hamster';trainer.hidden=true;updateButtons();syncMusic();message('Secret Side B. Hamster Disk Club.');}
function backSide(){if(phase!=='hamster')return;phase=beforeHamster;if(phase==='show')showPatch();updateButtons();syncMusic();}
$('back').onclick=backSide;
const SEQ='27xp72';
function secretKey(k){code=(code+k.toLowerCase()).slice(-SEQ.length);if(code===SEQ){code='';openSide();}}
let taps=[],cornerTouch=0;cv.style.pointerEvents='none';
$('stage').addEventListener('pointerdown',e=>{if(e.target.closest?.('button,input,section')||!['show','patched'].includes(phase))return;const r=$('stage').getBoundingClientRect();const left=e.clientX-r.left<56, right=r.right-e.clientX<56, top=e.clientY-r.top<54;const corner=top?(left?'L':right?'R':''):'';
 if(!corner)return;const now=performance.now();if(now-cornerTouch>2800)taps=[];cornerTouch=now;taps.push(corner);taps=taps.slice(-6);if(taps.join('')==='LLRLRR'){taps=[];openSide();}});
$('loadNow').onclick=launch;
document.addEventListener('keydown',e=>{if(e.repeat||e.isComposing)return;unlock();
 if(e.key==='Escape'){if(phase==='hamster')backSide();else closeConsole();return;}
 if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 if(e.key==='~'||e.code==='Backquote'){if(phase==='show')showPatch();showConsole();return;}
 if(e.code==='Space'&&consolePanel.hidden){if(e.target?.tagName==='BUTTON')return;e.preventDefault();if(phase==='ready')launch();else if(phase==='show')showPatch();else if(phase==='patched')trainerBtn.click();return;}
 if(e.key.length===1)secretKey(e.key);
});
$('sound').onclick=()=>{if(selected||soundWanted&&!song()){soundWanted=false;++unlockId;stopMusic();}else{soundWanted=true;paintAudio();unlock();}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#sound'))unlock();},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){++unlockId;stopMusic();}else unlock();});
function setPauseLabel(){$('motion').textContent=reduced?'BILD WEITER':'BILD PAUSE';$('motion').setAttribute('aria-pressed',String(reduced));}
frozen=pauseFrom;
$('motion').onclick=()=>{const now=performance.now();if(!reduced){frozen=now-motionOffset;pauseFrom=now;}else motionOffset+=now-pauseFrom;reduced=!reduced;setPauseLabel();};setPauseLabel();
$('full').onclick=()=>{const r=document.documentElement;const f=r.requestFullscreen||r.webkitRequestFullscreen;if(!f){message('Die Seite füllt die verfügbare Fläche.');return;}try{(document.fullscreenElement?document.exitFullscreen():f.call(r))?.catch(()=>{});}catch{}};
document.addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'VOLLBILD AUS':'VOLLBILD';});
if(navigator.getAutoplayPolicy?.('audiocontext')!=='disallowed')unlock();
requestAnimationFrame(tick);
