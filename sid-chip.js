/* Sample-free PAL tracker synth: bass, lead and a single time-shared arp/drum voice. */
class RealityPALChip extends AudioWorkletProcessor {
 constructor(){
  super();this.q=[];this.head=0;this.reset();
  this.port.onmessage=({data})=>{
   if(data.type==='reset'){this.q.length=0;this.head=0;this.reset();}
   if(data.type==='ticks')this.q.push(...data.items);
  };
 }
 reset(){
  this.v=Array.from({length:3},()=>({p:0,hz:0,targetHz:0,gain:0,amp:0,kind:1,duty:.5,targetDuty:.5,vib:0,old:0,out:0,fade:0}));
  this.s1=0;this.s2=0;this.cut=this.cutTarget=.09;this.x1=0;this.y1=0;this.qInv=.55;this.noise=0x75ee335d;this.noiseLow=0;this.lfo=0;
 }
 blep(p,w){
  if(p<w){const t=p/w;return 2*t-t*t-1;}
  if(p>1-w){const t=(p-1)/w;return t*t+2*t+1;}
  return 0;
 }
 load(e){
  for(let i=0;i<3;i++){
   const s=this.v[i],a=e[i+1];s.amp=a[2];
   if(!a[0]){s.vib=0;continue;}
   if(a[0]!==s.kind){s.old=s.out;s.fade=1;s.kind=a[0];if(a[1]>0)s.hz=a[1];if(a[0]===3)s.p=0;}
   if(a[1]>0){if(s.gain<.012)s.hz=a[1];s.targetHz=a[1];}
   s.targetDuty=a[3];s.vib=a[4];
   if(i===0){this.cutTarget=Math.tan(Math.PI*a[7]/sampleRate);this.qInv=1/a[8];}
  }
 }
 process(_input,outputs){
  const o=outputs[0][0];if(!o)return true;
  const rate=sampleRate, twopi=Math.PI*2, smooth=1-Math.exp(-1/(rate*.0024)), glide=1-Math.exp(-1/(rate*.0032)),dc=Math.pow(.999,48000/rate);
  for(let i=0;i<o.length;i++){
   const frame=currentFrame+i;
   while(this.head<this.q.length&&this.q[this.head][0]<=frame)this.load(this.q[this.head++]);
   this.cut+=(this.cutTarget-this.cut)*smooth;
   this.lfo+=6.4/rate;if(this.lfo>=1)this.lfo-=1;
   let sum=0;
   for(let v=0;v<3;v++){
    const s=this.v[v];
    s.gain+=(s.amp-s.gain)*smooth;s.hz+=(s.targetHz-s.hz)*glide;s.duty+=(s.targetDuty-s.duty)*smooth;
    const dp=Math.min(.46,Math.max(.0000001,s.hz*(1+(s.vib?Math.sin(this.lfo*twopi)*s.vib:0))/rate));
    let y;
    if(s.kind===3)y=Math.sin(s.p*twopi);
    else if(s.kind>=4){
     let x=this.noise|0;x^=x<<13;x^=x>>>17;x^=x<<5;this.noise=x|0;
     const raw=x/2147483648;this.noiseLow+=(raw-this.noiseLow)*(s.kind===5?.13:.075);
     y=(raw-this.noiseLow)*(s.kind===4?.76:.85);
    }else if(s.kind===2)y=2*s.p-1-this.blep(s.p,dp);
    else{const q=s.p>=s.duty?s.p-s.duty:1+s.p-s.duty;y=(s.p<s.duty?1:-1)+this.blep(s.p,dp)-this.blep(q,dp);}
    s.p+=dp;if(s.p>=1)s.p-=1;
    const live=y*s.gain;
    s.out=s.fade>0?live*(1-s.fade)+s.old*s.fade:live;s.fade=Math.max(0,s.fade-1/64);
    if(v===0){
     const g=this.cut,k=this.qInv;
     const band=(this.s1+g*(s.out-this.s2))/(1+g*(g+k));
     const low=this.s2+g*band;this.s1=2*band-this.s1;this.s2=2*low-this.s2;
     sum+=low*.93;
    }else sum+=s.out;
   }
   const hp=sum-this.x1+dc*this.y1;this.x1=sum;this.y1=hp;
   o[i]=hp/(1+.24*Math.abs(hp));
  }
  if(this.head>128){this.q=this.q.slice(this.head);this.head=0;}
  return true;
 }
}
registerProcessor('reality-pal-chip',RealityPALChip);
