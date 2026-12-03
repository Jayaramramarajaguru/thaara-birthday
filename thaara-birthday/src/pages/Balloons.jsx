import {useMemo,useState} from 'react';
import {COLORS,rnd} from '../utils';
import Confetti from '../components/Confetti';

const WISHES=["You have the prettiest smile ever 😊","May every dream of yours come true ✨","You make ordinary days feel special 🌸","Stay as lovely as you are 💖","Wishing you endless laughter 😄","You deserve all the happiness 🌈","Another year, another reason to celebrate you 🎉","Never stop shining, Thaara ⭐"];
export default function Balloons(){
 const pos=useMemo(()=>WISHES.map((_,i)=>({l:6+(i%4)*24+rnd(-3,3),t:i<4?4:46+rnd(-4,6),c:COLORS[i%6],d:rnd(0,2)})),[]);
 const [gone,setGone]=useState([]);const [msg,setMsg]=useState("Pop a balloon to read a wish 🎈");const [fx,setFx]=useState([]);
 const pop=i=>{if(gone.includes(i))return;setGone([...gone,i]);setMsg(WISHES[i]);setFx(f=>[...f,{i,k:Date.now()}]);};
 return <div className="page">
  <h2 className="script">Pop the balloons!</h2>
  <div className="sky">
   {pos.map((p,i)=>!gone.includes(i)&&<div key={i} className="bal" onClick={()=>pop(i)} style={{left:p.l+"%",top:p.t+"%",background:`radial-gradient(circle at 30% 30%,#fff9,${p.c} 45%)`,animationDelay:p.d+"s",borderBottomColor:p.c}}><i/></div>)}
   {fx.map(f=><span key={f.k} className="pop" style={{left:pos[f.i].l+"%",top:pos[f.i].t+"%"}}>💥</span>)}
  </div>
  <div className="wish" key={msg}>{msg}</div>
  <p style={{opacity:.7}}>{gone.length}/{WISHES.length} wishes found</p>
  {gone.length===WISHES.length&&<Confetti n={60}/>}
 </div>;
}
