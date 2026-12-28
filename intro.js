'use strict';
const $=id=>document.getElementById(id), cv=$('screen'), g=cv.getContext('2d',{alpha:false});
const P=['#000000','#ffffff','#68372b','#70a4b2','#6f3d86','#588d43','#352879','#b8c76f','#6f4f25','#433900','#9a6759','#444444','#6c6c6c','#9ad284','#6c5eb5','#959595'];
// Hand-drawn 5x7 pixel alphabet, one 5-bit mask per scanline.
const F={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,27,17],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],'&':[12,18,20,8,21,18,13],'/':[1,1,2,4,8,16,16],':':[0,4,4,0,4,4,0],'.':[0,0,0,0,0,0,4],',':[0,0,0,0,0,4,8],'+':[0,4,4,31,4,4,0],'-':[0,0,0,31,0,0,0],'~':[0,0,0,9,22,0,0],'!':[4,4,4,4,4,0,4],'?':[14,17,1,2,4,0,4],' ':[0,0,0,0,0,0,0]};
const lines=' +++ Greetz to all you lamers, peace! +++ CRACKED BY AUTOMAN & CURSOR +++ NO RETAKES SINCE 1987 +++ REALITY.PRG VERIFIED +++ ';
let W=320,H=210,phase='ready', turboFrom=0, introFrom=0, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, frozen=0, pauseFrom=performance.now(), motionOffset=0;
const stars=Array.from({length:105},(_,i)=>[(i*71+i*i*17)%997/997,(i*193+i*i*29)%991/991,i%3]);
const mod=(n,d)=>(n%d+d)%d;
function fill(x,y,w,h,c){g.fillStyle=P[c];g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}
function glyph(ch,x,y,s,c,flip=false){const bits=F[ch.toUpperCase()]||F[' '];for(let j=0;j<7;j++){const col=typeof c==='function'?c(j):c;for(let i=0;i<5;i++)if(bits[j]&(16>>i)) fill(x+i*s,y+(flip?6-j:j)*(flip?1:s),s,flip?1:s,col);}}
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
 const gradient=[1,7,10,4,14,3,13,3];const line=k=>state.god?gradient[mod(k-Math.floor(t*9),8)]:[3,14,14,6,6,14,14][k];
 center('CASA CAUSALIS PRESENTS',20,1,13);
 for(const [str,yy] of [['AUTOMAN',y],['& CURSOR',y+s*9]]){center(str,yy+2+s,s,0);center(str,yy+s,s,6);center(str,yy,s,line);}
 bars(t,beat,true);
 center('REALITY // PRELOAD',y+s*18+1,1,1);
 center('RELEASE 27XP72',y+s*18+11,1,7);
 if(state.money==='on')center('CREDITS 999999',y+s*18+21,1,3);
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
// Original note sequences, chip-like pulse/triangle/noise, no samples or external assets.
const motifs=[[76,0,79,81,0,79,76,0,74,76,0,72,0,74,76,0],[77,0,81,84,0,81,79,0,76,77,0,74,0,76,77,0],[72,0,76,79,0,76,74,0,72,74,0,67,0,71,72,0],[74,0,77,81,0,77,76,0,74,77,0,83,0,81,79,0],[76,0,79,84,0,83,79,0,76,81,0,79,0,76,74,0],[77,0,81,86,0,84,81,0,79,81,0,77,0,76,74,0],[76,0,79,84,0,86,84,0,79,76,0,74,0,72,71,0],[74,0,77,81,0,79,77,0,76,74,0,71,0,74,79,0]];
let ctx,mix,sweep,noise,bus,timer,next,step,epoch,beatLen=.4,soundWanted=true,selected=null;
let unlockId=0;
function setup(){
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();
 sweep=ctx.createBiquadFilter();sweep.type='lowpass';sweep.Q.value=.8;sweep.frequency.value=2700;mix=ctx.createGain();mix.gain.value=.45;sweep.connect(mix);mix.connect(ctx.destination);
 noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.14),ctx.sampleRate);const data=noise.getChannelData(0);let seed=27072;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}
}
function voice(t,n,type,d,v,end){const o=ctx.createOscillator(),a=ctx.createGain(),f=440*2**((n-69)/12);o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d*.8);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.004);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(bus);o.start(t);o.stop(t+d+.005);}
function hat(t,d,v){const s=ctx.createBufferSource(),a=ctx.createGain(),h=ctx.createBiquadFilter();s.buffer=noise;h.type='highpass';h.frequency.value=1600;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(h);h.connect(a);a.connect(bus);s.start(t);s.stop(t+d);}
const song=()=>phase==='show'||phase==='patched'?'main':null;
function audioBeat(now){if(reduced)return 0;const b=selected==='main'&&ctx?.state==='running'?(ctx.currentTime-epoch)/beatLen:((now-introFrom)/1000)/.4;return Math.pow(1-mod(b,1),2.6);}
// Reality Transmission: original 64-bar score at 150 BPM (102.4 s).
// 8-bar sections: signal, theme, countertheme, break, climb, reprise, solo, return.
// Notes in the later sections are intervals above the current bass root + two octaves.
const riffs={
 counter:[
  [0,7,0,9,12,0,10,7,5,0,3,5,7,0,0,0],
  [0,5,0,7,11,0,7,5,4,0,7,0,12,11,7,0],
  [12,0,0,7,10,0,8,7,5,0,3,0,7,8,10,0],
  [0,7,8,0,11,0,12,0,14,12,11,7,5,0,0,0]
 ],
 break:[
  [12,0,0,0,0,0,0,7,0,0,0,0,3,0,0,0],
  [3,0,0,0,0,0,0,5,0,0,0,0,7,0,0,0],
  [15,0,0,0,0,0,0,12,0,0,0,0,7,0,0,0],
  [11,0,0,0,12,0,0,0,14,0,0,0,7,0,11,0]
 ],
 climb:[
  [3,0,5,7,0,8,10,0,12,0,10,8,7,0,5,0],
  [4,0,7,9,0,11,12,0,16,0,14,12,11,7,0,0],
  [7,0,0,10,12,0,15,12,10,8,0,7,10,0,8,7],
  [7,8,0,11,12,0,14,15,14,0,12,11,7,0,5,0]
 ],
 solo:[
  [12,15,17,0,19,17,15,12,10,12,0,7,8,10,12,0],
  [16,14,12,0,11,12,14,16,19,0,16,14,12,0,9,7],
  [7,10,12,15,0,17,15,12,10,0,7,8,10,7,5,0],
  [7,11,12,14,15,0,14,11,12,14,12,11,7,5,4,0]
 ]
};
const parts=[
 {r:[45,41,48,43,45,41,48,43],q:['m','M','M','M','m','M','M','M']},
 {r:[45,41,48,43,45,41,48,43],q:['m','M','M','M','m','M','M','M']},
 {r:[45,40,41,40,45,43,41,40],q:['m','M','M','M','m','M','M','M']},
 {r:[41,43,45,40,41,43,45,40],q:['M','M','m','M','M','M','m','M']},
 {r:[50,41,45,40,50,43,45,40],q:['m','M','m','M','m','M','m','M']},
 {r:[45,41,48,43,45,41,48,43],q:['m','M','M','M','m','M','M','M']},
 {r:[50,43,45,40,50,43,45,40],q:['m','M','m','M','m','M','m','M']},
 {r:[45,41,48,43,50,41,45,40],q:['m','M','M','M','m','M','m','M']}
];
const SID_BARS=64;
function playStep(t,j){
 const ts=beatLen/4,p=j%16,bar=Math.floor(j/16)%SID_BARS,part=bar>>3,b=bar%8;
 const r=parts[part].r[b],major=parts[part].q[b]==='M',third=major?4:3;
 const ch=[r+12,r+12+third,r+19,r+24];
 let n=0, len=1.25, lvl=.1;
 switch(part){
  case 0: if(b>=4&&[0,4,8,11,14].includes(p)){n=motifs[b][p];len=2.15;}break;
  case 1: n=motifs[b][p];break;
  case 2: {const d=riffs.counter[b%4][p];n=d?r+24+d:0;len=1.6;break;}
  case 3: {const d=riffs.break[b%4][p];n=d?r+24+d:0;len=3.45;lvl=.081;break;}
  case 4: {const d=riffs.climb[b%4][p];n=d?r+24+d:0;len=1.5;break;}
  case 5: n=motifs[b][p];if(n&&b>=4&&[4,10,12,14].includes(p)&&n<79)n+=12;len=1.53;break;
  case 6: {const d=riffs.solo[b%4][p];n=d?r+24+d:0;len=1.08;lvl=.092;break;}
  case 7: if(b<4)n=motifs[b][p];else if([0,5,10,14].includes(p)&&!(b===7&&p===14)){n=ch[(p+1)%4]+12;len=2.8;}break;
 }
 if(p%2===0){const tide=Math.sin((p/16+b)*Math.PI/2),base=[1250,2200,2400,920,2550,2800,2500,1450][part];sweep.frequency.setTargetAtTime(base+700*tide,t,.042);}
 if(n)voice(t,n,part===3?'triangle':'square',ts*len,lvl*(p===0?1.18:1));
 const patterns=[[0,1,2,1,0,2,3,2],[0,2,1,3,2,1,0,2],[3,1,2,0,1,3,2,1],[0,2,3,1],[0,1,2,3,1,2,3,2],[0,2,1,3,2,1,3,2],[3,2,1,0,1,2,3,2],[0,2,1,3]];
 const a=patterns[part], thin=part===3||(part===7&&b>4);
 if(!thin||p%2===0)for(let k=0;k<(thin?1:2);k++){
  const pitch=ch[a[(p*2+k+(p>>2))%a.length]]+(part===4&&p>=8?12:0);
  voice(t+k*ts/2,pitch,'square',ts*(thin?1.16:.38),thin?.028:k?.03:.041);
 }
 const bass=part===3?[0,7,12]:part===6?[0,3,6,8,11,14]:part===7&&b>5?[0,8]:[0,2,4,7,8,10,12,15];
 if(bass.includes(p))voice(t,r+([7,15].includes(p)?12:p===11?7:0),'triangle',ts*(thin?2.45:1.75),thin?.19:.25);
 if(p%4===0&&(!thin||p%8===0))voice(t,42,'sine',.10,thin?.19:.33,47);
 if((p===4||p===12)&&!thin)hat(t,.079,.094);else if(p%2===0&&(part!==3||p%4===0))hat(t,.027,thin?.019:.031);
}
function sched(){if(!selected)return;const now=ctx.currentTime;if(next<now-.06){const k=Math.max(step,Math.ceil((now+.015-epoch)/(beatLen/4)));step=k;next=epoch+k*(beatLen/4);}while(next<now+.12){playStep(next,step++);next+=beatLen/4;}}
function paintAudio(){$('sound').textContent=selected?'SOUND AUS':soundWanted?'SOUND AUTO':'SOUND AN';$('sound').setAttribute('aria-pressed',String(soundWanted));}
function stopMusic(){clearInterval(timer);timer=null;if(bus){const old=bus;bus=null;old.gain.setTargetAtTime(0,ctx.currentTime,.008);setTimeout(()=>old.disconnect(),160);}selected=null;paintAudio();}
function syncMusic(){
 const s=song();if(!soundWanted||document.hidden||!s||ctx?.state!=='running'){if(selected)stopMusic();return;}
 if(s===selected)return;
 if(selected)stopMusic();selected=s;beatLen=.4;bus=ctx.createGain();bus.connect(sweep);step=0;epoch=next=ctx.currentTime+.012;sched();timer=setInterval(sched,25);paintAudio();
}
function unlock(){
 if(!soundWanted||document.hidden)return;
 try{if(!ctx)setup();if(!ctx)return;if(ctx.state==='running'){syncMusic();return;}
 const id=++unlockId;ctx.resume().then(()=>{if(id===unlockId)syncMusic();}).catch(()=>{});
 }catch{ $('status').textContent='Audio nicht verfügbar.'; }
}
const trainer=$('trainer'),trainerBtn=$('trainerBtn'),consolePanel=$('console'),cmd=$('command'),tbtn=$('tilde');
const state={cheats:1,god:1,money:'on',noclip:0,retakes:true};
let patchTimer;function message(s){$('status').textContent=s;}
function launch(){if(phase!=='ready')return;unlock();phase='turbo';turboFrom=performance.now();$('loadNow').hidden=true;$('meter').hidden=false;$('pct').textContent='0%';message('Lädt.');}
function updateButtons(){
 const active=phase==='patched'||phase==='show',patch=phase==='patched',open=!consolePanel.hidden;
 tbtn.hidden=!patch;trainerBtn.hidden=!patch||open;trainerBtn.textContent=trainer.hidden?'TRAINER AN':'TRAINER AUS';
}
function enterIntro(now){phase='show';introFrom=reduced?frozen:now-motionOffset;$('boot').hidden=true;syncMusic();message('Cracked by Automan und Cursor.');updateButtons();patchTimer=setTimeout(()=>{if(phase==='show')showPatch();},4300);}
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
document.addEventListener('keydown',e=>{if(e.repeat||e.isComposing)return;unlock();
 if(e.key==='Escape'){closeConsole();return;}
 if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 if(e.key==='~'||e.code==='Backquote'){if(phase==='show')showPatch();showConsole();return;}
 if(e.code==='Space'&&consolePanel.hidden){if(e.target?.tagName==='BUTTON')return;e.preventDefault();if(phase==='ready')launch();else if(phase==='show')showPatch();else if(phase==='patched')trainerBtn.click();return;}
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
