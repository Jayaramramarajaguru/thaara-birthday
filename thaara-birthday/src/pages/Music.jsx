import {useState,useEffect,useRef} from 'react';
import {MEL,TRACKS} from '../utils';

export default function Music(){
 const [play,setPlay]=useState(false);const [tr,setTr]=useState(0);
 const ctx=useRef(null);const gain=useRef(null);
 const stop=()=>{if(ctx.current){try{ctx.current.close()}catch(e){}ctx.current=null}};
 const start=t=>{
  stop();
  const AC=window.AudioContext||window.webkitAudioContext;const c=new AC();ctx.current=c;
  const g=c.createGain();g.gain.value=.22;g.connect(c.destination);
  const T=TRACKS[t];let time=c.currentTime+.1;
  for(let loop=0;loop<30;loop++){
   MEL.forEach(([f,d])=>{
    const o=c.createOscillator(),e=c.createGain();o.type=T.wave;o.frequency.value=f;
    o.connect(e);e.connect(g);
    const dur=d*T.beat;e.gain.setValueAtTime(0,time);e.gain.linearRampToValueAtTime(1,time+.03);e.gain.exponentialRampToValueAtTime(.001,time+dur*.95);
    o.start(time);o.stop(time+dur);time+=dur;
   });
   time+=T.beat;
  }
 };
 useEffect(()=>stop,[]);
 const toggle=()=>{if(play){stop();setPlay(false)}else{start(tr);setPlay(true)}};
 const go=d=>{const n=(tr+d+TRACKS.length)%TRACKS.length;setTr(n);if(play)start(n)};
 return <div className="page">
  <h2 className="script">Your birthday song 🎶</h2>
  <div className="cdwrap"><div className={"cd"+(play?" play":"")}/></div>
  <div className={"eq"+(play?" on":"")}>{[0,1,2,3,4,5,6].map(i=><b key={i} style={{animationDelay:i*.09+"s"}}/>)}</div>
  <div className="tracks">
   <button className="arrow" onClick={()=>go(-1)}>‹</button>
   <div key={tr} className="wish" style={{minHeight:0,minWidth:210}}>{TRACKS[tr].name}</div>
   <button className="arrow" onClick={()=>go(1)}>›</button>
  </div>
  <button className="btn" onClick={toggle}>{play?"⏸ Pause":"▶ Play for Thaara"}</button>
 </div>;
}
