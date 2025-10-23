import { useEffect, useState } from "react";
export default function Navbar(){ const [hidden,setHidden]=useState(false);
  useEffect(()=>{ let last=window.scrollY; function onScroll(){ const cur=window.scrollY; if(cur<80){ setHidden(false); last=cur; return;} if(cur>last) setHidden(true); else setHidden(false); last=cur; } window.addEventListener('scroll', onScroll, {passive:true}); return ()=>window.removeEventListener('scroll', onScroll); },[]);
  return (
    <div className={`topnav ${hidden ? 'hidden' : ''}`} role="navigation" aria-label="quick links">
      <a href="#fleetSection">🏁 Fleet</a>
      <a href="#happyPanel">🙂 Customers</a>
      <a href="#offersBox">🎁 Offers</a>
      <a href="#contact">☎️ Contact</a>
    </div>
  )
}
