import {useState,useEffect,useRef} from 'react';
import {NICK} from '../config';
import Confetti from '../components/Confetti';

export default function Cake(){
 const [lit,setLit]=useState([true,true,true,true,true]);
 const out=lit.every(x=>!x);
 const mic=useRef(null);
 const blow=()=>{lit.forEach((_,i)=>setTimeout(()=>setLit(l=>l.map((v,j)=>j===i?false:v)),i*180));};
 const listen=async()=>{
  try{
   const s=await navigator.mediaDevices.getUserMedia({audio:true});
   const c=new (window.AudioContext||window.webkitAudioContext)();const a=c.createAnalyser();c.createMediaStreamSource(s).connect(a);
   const d=new Uint8Array(a.frequencyBinCount);
   mic.current=setInterval(()=>{a.getByteFrequencyData(d);const v=d.reduce((x,y)=>x+y,0)/d.length;if(v>60){clearInterval(mic.current);s.getTracks().forEach(t=>t.stop());blow();}},100);
  }catch(e){blow();}
 };
 useEffect(()=>()=>clearInterval(mic.current),[]);
 return <div className="page">
  <h2 className="script">{out?"Wish granted! 🎉":"Make a wish & blow! 🎂"}</h2>
  <div className="cake">
   <div className="candles">{lit.map((l,i)=><div key={i} className="candle">{l?<div className="flame"/>:<div className="flame out"/>}</div>)}</div>
   <div className="tier t3"/><div className="tier t2"/><div className="tier t1"/><div className="plate"/>
  </div>
  <p className="sub">{out?`Every candle is out, ${NICK}. I hope your wish comes true. 💖`:"Close your eyes, think of something beautiful…"}</p>
  {!out&&<div><button className="btn" onClick={blow}>💨 Blow candles</button><button className="btn ghost" onClick={listen}>🎤 Blow into mic</button></div>}
  {out&&<Confetti n={120}/>}
 </div>;
}
