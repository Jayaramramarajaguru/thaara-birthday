import {useState,useEffect} from 'react';
import {LETTER,NAME,NICK} from '../config';
import Confetti from '../components/Confetti';

export default function Final(){
  const [n,setN]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setN(x=>x<LETTER.length?x+1:x),38);return()=>clearInterval(t)},[]);
  return (
    <div className="page">
      <h2 className="script">A letter for {NICK} 💌</h2>
      <div className="letter">
        <span className="ghost">{LETTER}</span>
        <span className="typed">{LETTER.slice(0,n)}<span className="pulse">▍</span></span>
      </div>
      <h1 className="script end">Happy Birthday {NAME}!</h1>
      <div className="bigheart pulse" style={{fontSize:'2.6rem'}}>🥳</div>
      <Confetti n={100}/>
    </div>
  );
}
