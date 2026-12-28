/* Reality Transmission / PAL cut. Original score and browser-side tracker. */
(() => {
'use strict';
const TICK=.020, BPM=125, SIXTEENTH=6, BAR=16*SIXTEENTH, LOOP=4*BAR, END=24*BAR;
const noteHz=n=>440*2**((n-69)/12);
const chord=(root,quality)=>({root,tones:[root+12,root+12+(quality==='m'?3:4),root+19,root+24]});
const chords=[chord(45,'m'),chord(41,'M'),chord(48,'M'),chord(40,'M'),
 chord(45,'m'),chord(41,'M'),chord(48,'M'),chord(43,'M'),chord(45,'m'),chord(50,'m'),chord(41,'M'),chord(40,'M'),
 chord(50,'m'),chord(45,'m'),chord(41,'M'),chord(40,'M'),chord(41,'M'),chord(48,'M'),chord(50,'m'),chord(40,'M'),
 chord(45,'m'),chord(41,'M'),chord(50,'m'),chord(40,'M')];
/* [sixteenth offset, MIDI note, length in PAL ticks, slide-in]. */
const patterns=[
 [],[],[[8,72,16],[12,76,15,1]],[[0,71,20],[8,74,16],[12,76,17,1]],
 [[0,76,14],[3,79,11],[6,81,18,1],[10,79,9],[12,76,17]],
 [[0,77,16],[4,76,9],[6,72,17],[10,74,10],[13,76,15,1]],
 [[0,79,15],[3,76,11],[6,72,17],[10,74,11],[13,76,14]],
 [[0,74,17],[4,71,12],[8,67,22],[13,72,15,1]],
 [[0,76,15],[3,79,10],[6,81,17,1],[10,83,10],[12,84,20,1]],
 [[0,81,18],[4,77,12],[7,74,16],[11,77,10],[14,76,10]],
 [[0,77,22],[5,76,10],[8,72,16],[12,69,17]],
 [[0,71,14],[4,74,11],[7,76,16],[11,68,11],[14,71,11,1]],
 [[0,74,12],[3,77,10],[6,81,18],[10,84,10],[12,86,17,1]],
 [[0,84,15],[3,81,10],[6,79,15],[10,76,12],[13,81,14]],
 [[0,77,12],[3,81,10],[6,84,18],[10,81,11],[13,77,12]],
 [[0,76,12],[3,80,11],[6,83,17],[10,80,11],[13,76,14]],
 [[0,81,10],[2,84,10],[4,86,10],[6,84,10],[8,81,13],[11,77,11],[14,81,10]],
 [[0,79,12],[3,76,11],[6,72,15],[10,76,11],[13,79,14]],
 [[0,77,12],[3,81,9],[5,84,10],[7,81,13],[10,77,12],[13,74,15]],
 [[0,76,12],[3,74,11],[6,71,15],[10,68,11],[13,71,14,1]],
 [[0,81,30],[8,76,29]],[[0,77,27],[8,72,26]],
 [[0,74,28],[7,77,17],[12,81,16]],
 [[0,80,17],[4,76,20],[9,74,13],[12,71,19,1]]
];
const bassStyles=[[0,0,-1,12,0,-1,7,-1,0,0,-1,12,0,-1,7,-1],[0,-1,0,12,0,-1,7,12,0,-1,0,12,0,7,-1,12],[0,12,-1,0,7,-1,12,0,0,12,-1,0,7,12,0,-1],[0,-1,-1,12,-1,-1,7,-1,0,-1,-1,12,-1,7,-1,-1]];
// Each row is a tick. Each event contains exactly one command per hardware-style voice.
const silent=[0,0,0,.5,0,0,0,1500,1];
const seq=Array.from({length:END},(_,pos)=>{
 const bar=Math.floor(pos/BAR),at=pos% BAR,slot=Math.floor(at/SIXTEENTH),k=at%SIXTEENTH;
 const c=chords[bar],mode=bar<4?0:bar<12?1:bar<20?2:3;
 let sem=bassStyles[mode][slot];if(sem===7&&c.root===40&&slot>9&&bar===23)sem=12;
 const a=sem<0||k===5?silent:[(bar+slot)%4===2?2:1,noteHz(c.root+sem),k<2?.37:.27,.33,0,0,0,780+660*(.5+.5*Math.sin(pos*.018))+900*Math.exp(-k*.66),1.85+Math.sin(pos*.024)*.33];
 let b=silent;const line=patterns[bar];
 for(let i=0;i<line.length;i++){
  const [offset,n,len,slide]=line[i],age=at-offset*SIXTEENTH;
  if(age<0||age>=len)continue;
  const from=i?line[i-1][1]:n-5;
  const f=slide&&age<5?noteHz(from+(n-from)*Math.min(1,(age+1)/5)):noteHz(n);
  const v=age>=7?Math.min(1,(age-6)/5)*.021:0;
  b=[1,f,age>=len-2?.12:mode===3?.24:.32,.34+.125*Math.sin(pos*.083),v,0,0,0,0];break;
 }
 let d=silent;
 const kick=slot===0||slot===8||mode===2&&slot===14,snare=slot===4||slot===12,hat=slot%2===0;
 const fill=(bar===11||bar===19)&&slot>=12&&[12,14,15].includes(slot);
 if(fill&&k<3)d=[4,0,[slot===15?.61:.51,.33,.16][k],.5,0,0,0,0,0];
 else if(kick&&k<4)d=[3,[154,100,66,50][k],[.71,.56,.4,.22][k],.5,0,0,0,0,0];
 else if(snare&&k<3&&mode!==3)d=[4,0,[.48,.29,.12][k],.5,0,0,0,0,0];
 else if(hat&&k===0&&mode!==3)d=[5,0,.19,.5,0,0,0,0,0];
 else if(mode!==3||slot%2===0)d=[1,noteHz(c.tones[(at+(mode===2?slot:0))%4]+(mode===2&&k>=3?12:0)),mode===0?.19:.14,.23,0,0,0,0,0];
 return [a,b,d];
});
let ctx,node,master,ready,running=false,interval,frameReq;
let count=0,base=0,beatQueue=[],lastBeat=-Infinity, generation=0, request=0, resetGate=null;
const events=new EventTarget();
function prepare(){
 if(!ctx){
  const A=window.AudioContext||window.webkitAudioContext;if(!A) return Promise.reject(Error('Web Audio fehlt'));
  ctx=new A({latencyHint:'interactive'});
  master=ctx.createGain();master.gain.value=.35;master.connect(ctx.destination);
 }
 // Call resume synchronously from the user's gesture, before awaiting the worklet.
 const resumed=ctx.resume();
 if(!ready)ready=ctx.audioWorklet.addModule('./sid-chip.js?v=pal2').then(()=>{
  node=new AudioWorkletNode(ctx,'reality-pal-chip',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[1]});node.connect(master);
 }).catch(e=>{ready=null;throw e;});
 return Promise.all([resumed,ready]);
}
function posAt(i){return i<END?i:LOOP+(i-END)%(END-LOOP);}
function queue(){
 if(!running)return;const now=ctx.currentTime,items=[];
 if(base+count*TICK<now-.06) count=Math.max(count,Math.ceil((now+.02-base)/TICK));
 const ahead=document.hidden?1.5:.22;
 if(document.hidden)while(beatQueue.length&&beatQueue[0].time<heard()-.1)beatQueue.shift();
 while(base+count*TICK<now+ahead){
  const pos=posAt(count),time=base+count*TICK;
  items.push([Math.round(time*ctx.sampleRate),...seq[pos]]);
  if(pos%24===0)beatQueue.push({time,beat:(pos%BAR)/24,bar:Math.floor(pos/BAR)+1,bpm:BPM});
  count++;
 }
 if(items.length)node.port.postMessage({type:'ticks',items});
}
const heard=()=>ctx.currentTime-(ctx.outputLatency||0);
document.addEventListener('visibilitychange',queue);
function monitor(){
 if(!running)return;const time=heard();
 while(beatQueue.length&&beatQueue[0].time<=time){const beat=beatQueue.shift();if(time-beat.time>.1)continue;lastBeat=beat.time;events.dispatchEvent(new CustomEvent('beat',{detail:beat}));document.dispatchEvent(new CustomEvent('reality:beat',{detail:beat}));}
 frameReq=requestAnimationFrame(monitor);
}
async function play(){
 const wanted=++request;const token=generation;
 await prepare();if(resetGate)await resetGate;if(wanted!==request||token!==generation||running)return;
 if(count===0)base=ctx.currentTime+.04;
 running=true;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(.35,ctx.currentTime,.009);queue();interval=setInterval(queue,28);monitor();
}
function pause(){
 const id=++request;if(!ctx)return;
 running=false;clearInterval(interval);cancelAnimationFrame(frameReq);
 master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,.008);
 setTimeout(()=>{if(id===request)ctx.suspend().catch(()=>{});},50);
}
function stop(){
 const token=++generation;pause();count=0;base=0;lastBeat=-Infinity;beatQueue=[];
 if(!ctx)return;
 const gate=new Promise(resolve=>setTimeout(()=>{
  if(token===generation&&node)node.port.postMessage({type:'reset'});
  resolve();
 },50));
 resetGate=gate;gate.then(()=>{if(resetGate===gate)resetGate=null;});
}
function envelope(){if(!running||!ctx||!Number.isFinite(lastBeat))return 0;return Math.pow(Math.min(1,Math.max(0,1-(heard()-lastBeat)/.48)),2.6);}
window.realitySID={prepare,play,pause,stop,events,envelope,get playing(){return running;}};
})();
