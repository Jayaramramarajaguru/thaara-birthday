import {useMemo} from 'react';
import {createPortal} from 'react-dom';
import {COLORS,rnd} from '../utils';

export default function Confetti({n=80}){
  const bits=useMemo(()=>Array.from({length:n},(_,i)=>({l:rnd(0,100),c:COLORS[i%6],d:rnd(0,1.5),t:rnd(2.5,5),r:Math.random()>.5})),[n]);
  return createPortal(
    <div className="cf-layer">
      {bits.map((b,i)=><div key={i} className="cf" style={{left:b.l+'%',background:b.c,animationDelay:b.d+'s',animationDuration:b.t+'s',borderRadius:b.r?'50%':'2px'}}/>)}
    </div>,
    document.body
  );
}
