import {motion} from 'framer-motion';
import {NAME,NICK} from '../config';

export default function Welcome({next}){
 return <div className="page">
  <motion.div className="bigheart" animate={{scale:[1,1.25,1,1.2,1]}} transition={{repeat:Infinity,duration:1.2}}>💖</motion.div>
  <p className="script" style={{fontSize:"1.5rem",color:"#ffd166",margin:0}}>Today is all about you…</p>
  <motion.h1 className="script" initial={{y:-60,opacity:0}} animate={{y:0,opacity:1}} transition={{type:"spring",delay:.2}}>Happy Birthday<br/>{NICK}!</motion.h1>
  <p className="sub">Hey {NAME}, I made a tiny world just for you. Balloons, music, cake and a few surprises are waiting. 🎈</p>
  <button className="btn" onClick={next}>Open your surprise 🎁</button>
 </div>;
}
