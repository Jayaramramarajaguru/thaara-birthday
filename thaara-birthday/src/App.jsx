import {useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import Bg from './components/Bg';
import Welcome from './pages/Welcome';
import Balloons from './pages/Balloons';
import Music from './pages/Music';
import Cake from './pages/Cake';
import Gifts from './pages/Gifts';
import Final from './pages/Final';

const pages=[Welcome,Balloons,Music,Cake,Gifts,Final];

export default function App(){
  const [p,setP]=useState(0);
  const [dir,setDir]=useState(1);
  const P=pages[p];
  const go=d=>{setDir(d);setP(x=>Math.min(pages.length-1,Math.max(0,x+d)))};
  const jump=i=>{setDir(i>p?1:-1);setP(i)};
  return (
    <>
      <Bg/>
      <div className="stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div key={p} custom={dir}
            style={{flex:1,display:'flex',flexDirection:'column',minHeight:0}}
            initial={{opacity:0,x:80*dir,scale:.92}}
            animate={{opacity:1,x:0,scale:1}}
            exit={{opacity:0,x:-80*dir,scale:.92}}
            transition={{duration:.35}}>
            <P next={()=>go(1)}/>
          </motion.div>
        </AnimatePresence>
        <div className="nav">
          <button className="btn ghost" disabled={p===0} onClick={()=>go(-1)} style={{opacity:p===0?.3:1}}>‹ Back</button>
          <div className="dots">{pages.map((_,i)=><div key={i} className={'dot'+(i===p?' on':'')} onClick={()=>jump(i)}/>)}</div>
          <button className="btn" disabled={p===pages.length-1} onClick={()=>go(1)} style={{opacity:p===pages.length-1?.3:1}}>Next ›</button>
        </div>
      </div>
    </>
  );
}
