import {useState} from 'react';
import {createPortal} from 'react-dom';
import {motion} from 'framer-motion';
import Confetti from '../components/Confetti';

const GIFTS=[["🌹","A rose for you","May your life bloom with love and joy."],["🧸","A cuddly bear","A big warm hug for you today and always."],["💍","A sparkle","You shine brighter than anything I know."],["🍫","Sweet treats","Because you make life sweeter, Thaara."],["📖","A promise","Every chapter of your year ahead will be beautiful."]];
export default function Gifts(){
 const [open,setOpen]=useState([]);const [sel,setSel]=useState(null);
 const cols=["#ff4f8b","#a24bff","#1fb6a6","#ff9f1c","#4d7cff"];
 return <div className="page">
  <h2 className="script">Five gifts for you 🎁</h2>
  <p className="sub">Tap each one to open it.</p>
  <div className="grid">
   {GIFTS.map((g,i)=><div key={i} className={"gift"+(open.includes(i)?" open":"")} style={{"--c":cols[i]}} onClick={()=>{setOpen(o=>o.includes(i)?o:[...o,i]);setTimeout(()=>setSel(i),500)}}>
    <div className="em">{g[0]}</div><div className="gb"/><div className="gl"/>
   </div>)}
  </div>
  {open.length===5&&<p className="script" style={{color:"#ffd166",fontSize:"1.4rem"}}>All opened! One more page… 💌</p>}
  {sel!==null&&createPortal(<div className="modal" onClick={()=>setSel(null)}>
   <motion.div className="card" initial={{scale:.3,rotate:-15,opacity:0}} animate={{scale:1,rotate:0,opacity:1}} transition={{type:"spring"}}><div className="big">{GIFTS[sel][0]}</div><h2 className="script">{GIFTS[sel][1]}</h2><p>{GIFTS[sel][2]}</p><button className="btn">Aww 💖</button></motion.div>
   <Confetti n={50}/>
  </div>,document.body)}
 </div>;
}
