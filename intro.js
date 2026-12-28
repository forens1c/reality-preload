'use strict';
const cv=document.getElementById('demo'), g=cv.getContext('2d'), btn=document.getElementById('audio'), pause=document.getElementById('motion'), status=document.getElementById('status');
let still=matchMedia('(prefers-reduced-motion: reduce)').matches,last=0;
const stars=Array.from({length:85},(_,i)=>[(i*83+i*i*31)%320,(i*53+i*i*11)%192,0.12+(i%6)*.11,i%4]);
function frame(ts){
 let t=still?last:ts/16.667; last=t;
 g.fillStyle='#151040';g.fillRect(0,0,320,192);
 for(let [x,y,v,c] of stars){g.fillStyle=['#47347c','#6a5bd1','#a59be7','#8fe0ea'][c];g.fillRect(Math.floor(((x-t*v)%320+320)%320),y,1+(c===3),1);}
 for(let k=0;k<5;k++){const y=33+k*32+Math.sin(t*.021+k*.88)*12;
 const pal=['#5740a7','#783bac','#495eab','#526d9a','#975687'];
 g.fillStyle=pal[k];g.fillRect(0,Math.floor(y),320,3);g.fillStyle='#26205c';g.fillRect(0,Math.floor(y)+3,320,3);}
 g.fillStyle='#161147aa';g.fillRect(0,37,320,112);
 g.strokeStyle='#4b4a9a';const floor=181;g.beginPath();for(let x=-130;x<490;x+=28){g.moveTo(160+(x-160)*.15,139);g.lineTo(x,floor);}for(let n=0;n<6;n++){const q=(n+(t*.025)%1)/6;const y=139+42*q*q;g.moveTo(0,y);g.lineTo(320,y);}g.stroke();
 g.fillStyle='#b9a2ff';g.font='bold 14px monospace';for(let j=0;j<4;j++){const x=((j*90+t*.47)%370)-25,y=27+Math.sin(j*1.7+t*.03)*9;g.fillText('~',x,y);}
 requestAnimationFrame(frame);
}
function setStill(v){still=v;document.body.classList.toggle('paused',v);pause.textContent=v?'BILD FORTSETZEN':'BILD PAUSIEREN';pause.setAttribute('aria-pressed',String(v));}
setStill(still);pause.onclick=()=>setStill(!still);requestAnimationFrame(frame);

// Original 8-bit loop. Three synthetic chip-like voices + a quiet noise channel.
const lead=[
 [76,0,79,81,0,79,76,0,74,76,0,72,0,74,76,0],
 [77,0,81,84,0,81,79,0,76,77,0,74,0,76,77,0],
 [72,0,76,79,0,76,74,0,72,74,0,67,0,71,72,0],
 [74,0,77,81,0,77,76,0,74,77,0,83,0,81,79,0],
 [76,0,79,84,0,83,79,0,76,81,0,79,0,76,74,0],
 [77,0,81,86,0,84,81,0,79,81,0,77,0,76,74,0],
 [76,0,79,84,0,86,84,0,79,76,0,74,0,72,71,0],
 [74,0,77,81,0,79,77,0,76,74,0,71,0,74,79,0]
];
const roots=[45,41,48,43,45,41,48,43], chords=[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]];
let ctx,bus,filter,master,noise,clock,playing=false,next=0,i=0;const dt=60/148/4;
function setup(){
 const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('audio not available');ctx=new Audio();
 filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=3100;master=ctx.createGain();master.gain.value=.46;filter.connect(master);master.connect(ctx.destination);
 noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.12),ctx.sampleRate);const data=noise.getChannelData(0);let seed=27072;for(let p=0;p<data.length;p++){seed=(seed*1664525+1013904223)>>>0;data[p]=seed/2147483648-1;}
}
function voice(t,n,type,d,v,end){const o=ctx.createOscillator(),a=ctx.createGain(),f=440*2**((n-69)/12);o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d*.8);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(bus);o.start(t);o.stop(t+d+.01);}
function hat(t,d,v){const s=ctx.createBufferSource(),a=ctx.createGain(),h=ctx.createBiquadFilter();s.buffer=noise;h.type='highpass';h.frequency.value=1800;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(h);h.connect(a);a.connect(bus);s.start(t);s.stop(t+d);}
function step(t,j){const bar=(j>>4)%8,p=j%16,n=lead[bar][p],r=roots[bar];if(n)voice(t,n,'square',dt*(p===0?1.7:1.15),p===0?.104:.078);voice(t,chords[bar%4][[0,2,1,3,2,1,0,2][p%8]],'square',dt*.66,p%4===2?.046:.027);
 if([0,2,4,7,8,10,12,15].includes(p))voice(t,r+([7,15].includes(p)?12:0),'triangle',dt*1.9,.26);
 if(p%4===0)voice(t,42,'sine',.10,.28,47);
 if(p===4||p===12)hat(t,.085,.12);else if(p%2===0)hat(t,.031,.045);
}
function schedule(){if(!playing)return; if(next<ctx.currentTime-.05)next=ctx.currentTime+.02;while(next<ctx.currentTime+.13){step(next,i++);next+=dt;}}
function paint(on){status.textContent=on?'SID ONLINE · ORIGINAL CHIP LOOP':'READY. · SOUND OFF';btn.textContent=on?'SOUND AUS':'SOUND AN';btn.setAttribute('aria-pressed',String(on));}
function stop(){if(!playing)return;playing=false;clearInterval(clock);const old=bus;old.gain.setTargetAtTime(0,ctx.currentTime,.009);setTimeout(()=>old.disconnect(),160);paint(false);}
function beginMusic(){if(playing || !ctx || ctx.state!=='running')return;bus=ctx.createGain();bus.connect(filter);i=0;next=ctx.currentTime+.035;playing=true;paint(true);schedule();clock=setInterval(schedule,25);}
let soundWanted=true, audioTicket=0;
function tryMusic(){if(!soundWanted||playing||document.hidden)return;let ticket=++audioTicket;
 try{if(!ctx)setup();if(ctx.state==='running'){beginMusic();return;}
 // Each gesture can resume the same context even when a prior attempt is pending.
 ctx.resume().then(()=>{if(ticket===audioTicket&&soundWanted&&!document.hidden)beginMusic();}).catch(()=>{});
 }catch{status.textContent='SOUND NICHT VERFÜGBAR';}
}
btn.onclick=()=>{if(playing){soundWanted=false;++audioTicket;stop();}else{soundWanted=true;tryMusic();}};
document.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#audio'))tryMusic();},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){++audioTicket;stop();}else tryMusic();});
if(navigator.getAutoplayPolicy?.('audiocontext')!=='disallowed')tryMusic();

const el=id=>document.getElementById(id);
const start=el('start'),boot=el('boot'),bar=el('progress'),pct=el('percent'),loadText=el('loadText'),loaded=el('patchedPane'),loading=el('loadingPane'),tilde=el('tilde'),consolePane=el('console'),cmd=el('command'),out=el('echo'),full=el('full'),hint=el('space');
let phase='ready';
function fullscreen(){
 const root=document.documentElement;
 const ask=root.requestFullscreen||root.webkitRequestFullscreen;
 if(!ask){hint.textContent='SCREEN FIT · BROWSER-LEISTE BLEIBT';return;}
 try{if(document.fullscreenElement){document.exitFullscreen?.()?.catch(()=>{});return;}ask.call(root)?.catch(()=>{hint.textContent='SCREEN FIT · BROWSER-LEISTE BLEIBT';});}catch{hint.textContent='SCREEN FIT · BROWSER-LEISTE BLEIBT';}
}
full.onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'VOLLBILD AUS':'VOLLBILD';});
function runLoad(){
 tryMusic();if(phase==='loading')return;
 closeConsole(false);phase='loading';boot.hidden=false;loading.hidden=false;loaded.hidden=true;tilde.hidden=true;bar.value=0;
 pct.textContent='0%';loadText.textContent='LOAD "REALITY",8,1';start.disabled=true;hint.textContent='LOADING REALITY DISK…';
 const labels=['LOAD "REALITY",8,1','SEARCHING FOR REALITY','LOADING…','APPLYING PATCH…'];
 let beginning=null;
 function tick(time){
  if(beginning===null)beginning=time;
  const n=Math.min(100,Math.floor((time-beginning)*.043));bar.value=n;pct.textContent=n+'%';
  loadText.textContent=labels[n<18?0:n<44?1:n<81?2:3];
  if(n<100){requestAnimationFrame(tick);return;}
  phase='patched';loading.hidden=true;loaded.hidden=false;tilde.hidden=false;start.disabled=false;start.textContent='↻ RELOAD';hint.textContent='~ TO SHOW CONSOLE';
 }
 requestAnimationFrame(tick);
}
start.onclick=runLoad;
const state={cheats:1,god:1,money:'on'};
function renderConsole(){el('presets').textContent='sv_cheats '+state.cheats+'\nGod '+state.god+'\nMoney Hack '+state.money;}
function closeConsole(restore=true){const open=!consolePane.hidden;consolePane.hidden=true;tilde.setAttribute('aria-expanded','false');if(open&&restore)tilde.focus();}
function showConsole(){if(phase!=='patched')return;if(!consolePane.hidden){closeConsole();return;}renderConsole();out.textContent='TYPE HELP FOR COMMANDS.';consolePane.hidden=false;tilde.setAttribute('aria-expanded','true');}
tilde.setAttribute('aria-expanded','false');tilde.setAttribute('aria-controls','console');tilde.onclick=showConsole;
el('closeConsole').onclick=()=>closeConsole();
el('commands').onsubmit=e=>{
 e.preventDefault();const raw=cmd.value.trim().toLowerCase().replace(/\s+/g,' ');cmd.value='';if(!raw)return;
 if(raw==='help'){out.textContent='sv_cheats 0/1 · god 0/1 · money hack on/off · exit';return;}
 if(raw==='exit'){closeConsole();return;}
 let m;
 if(m=/^sv_cheats ([01])$/.exec(raw))state.cheats=Number(m[1]);
 else if(m=/^god ([01])$/.exec(raw))state.god=Number(m[1]);
 else if(m=/^money(?: hack)? (on|off)$/.exec(raw))state.money=m[1];
 else{out.textContent='UNKNOWN COMMAND. TRY HELP.';return;}
 renderConsole();out.textContent='OK.';
};
document.addEventListener('keydown',e=>{
 if(e.repeat||e.isComposing)return;
 if(e.key==='Escape'&&!consolePane.hidden){e.preventDefault();closeConsole();return;}
 if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
 if((e.key==='~'||e.code==='Backquote')&&phase==='patched'){e.preventDefault();tryMusic();showConsole();return;}
 if(e.code==='Space'&&consolePane.hidden){if(e.target?.tagName==='BUTTON')return;e.preventDefault();runLoad();}
});
