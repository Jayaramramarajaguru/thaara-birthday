import {useMemo} from 'react';
import {rnd} from '../utils';

export default function Bg(){
 const items=useMemo(()=>Array.from({length:26},(_,i)=>({e:["💖","💗","💕","✨","🌸","💓"][i%6],l:rnd(0,100),s:rnd(14,34),d:rnd(7,16),de:rnd(-16,0)})),[]);
 const stars=useMemo(()=>Array.from({length:40},()=>({l:rnd(0,100),t:rnd(0,100),d:rnd(0,3)})),[]);
 return <div className="bg">
  {stars.map((s,i)=><div key={i} className="star" style={{left:s.l+"%",top:s.t+"%",animationDelay:s.d+"s"}}/>)}
  {items.map((h,i)=><span key={i} className="fh" style={{left:h.l+"%",fontSize:h.s,animationDuration:h.d+"s",animationDelay:h.de+"s"}}>{h.e}</span>)}
 </div>;
}
