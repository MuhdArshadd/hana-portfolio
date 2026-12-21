"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, CodeXml, FolderOpen, House, Menu, Moon, Send, Sun, X } from "lucide-react";

const nav = ["Home", "About", "Experience", "Projects", "Skills", "Achievements", "Contact"];
const dockItems = [
 {name:"Home", Icon:House},
 {name:"Experience", Icon:BriefcaseBusiness},
 {name:"Projects", Icon:FolderOpen},
 {name:"Skills", Icon:CodeXml},
 {name:"Contact", Icon:Send},
];

function RecruiterDock({active, closeMenu}:{active:string;closeMenu:()=>void}) {
 return <div role="navigation" className="dock" aria-label="Quick links">
   {dockItems.map(({name,Icon})=><a key={name} href={"#"+name.toLowerCase()}
      onClick={closeMenu} aria-current={name===active?"location":undefined}>
     <Icon size={21} strokeWidth={1.9} aria-hidden="true"/>{name}
   </a>)}
 </div>;
}

function Bloom() {
  return <svg aria-hidden="true" viewBox="0 0 40 40" className="bloom">
    {[0,72,144,216,288].map(angle=><ellipse key={angle} cx="20" cy="11" rx="7.2" ry="10" transform={`rotate(${angle} 20 20)`} fill="#e99288"/>)}
    <circle cx="20" cy="20" r="5" fill="#ffdf8b"/>
  </svg>;
}
export default function Navigation({clock}:{clock:{kul:string;day:boolean} | null}) {
 const toggle = useRef<HTMLButtonElement>(null);
 const [active,setActive] = useState("Home");
 const [menu,setMenu] = useState(false);
 useEffect(()=>{
   const sections=nav.map(name=>document.getElementById(name.toLowerCase()));
   const update=()=>{
     let current="Home";
     sections.forEach((el,i)=>{if(el && el.getBoundingClientRect().top<=Math.min(240,innerHeight*.35))current=nav[i]});
     // On tall screens the last two anchors can share the same scroll position.
     if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
       const honors = document.getElementById("achievements");
       current = location.hash === "#achievements" && honors && honors.getBoundingClientRect().top >= 0
         ? "Achievements" : "Contact";
     }
     setActive(current);
   };
   update();
   window.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update);
   window.addEventListener("hashchange",update);
   return ()=>{
     window.removeEventListener("scroll",update);
     window.removeEventListener("resize",update);
     window.removeEventListener("hashchange",update);
   };
 },[]);
 useEffect(()=>{
   if (!menu) return;
   function dismiss(event: Event) {
     if (event.target instanceof Element && !event.target.closest("header")) setMenu(false);
   }
   function escape(event: KeyboardEvent) {
     if(event.key==="Escape") {
       setMenu(false);
       toggle.current?.focus();
     }
   }
   document.addEventListener("keydown",escape);
   document.addEventListener("pointerdown",dismiss);
   document.addEventListener("focusin",dismiss);
   return ()=>{
     document.removeEventListener("keydown",escape);
     document.removeEventListener("pointerdown",dismiss);
     document.removeEventListener("focusin",dismiss);
   };
 },[menu]);
 return <>
  <a className="skip" href="#home">Skip to content</a>
  <header className={active==="Home"?"at-home":undefined}><div className="wrap head">
    <a className="logo" href="#home" onClick={()=>setMenu(false)}><Bloom/>Hana Humaira</a>
    <button ref={toggle} className="menu" aria-label={menu?"Close menu":"Open menu"} aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    <nav id="navigation" className={menu?"open":""} aria-label="Portfolio">
      {nav.map(name=><a key={name} className={name==="Contact"?"connect":""} aria-current={active===name?"location":undefined} href={"#"+name.toLowerCase()} onClick={()=>setMenu(false)}>{name==="Contact"?<>Let’s talk <ArrowUpRight size={16}/></>:name}</a>)}
    </nav>
    <div className="kul-clock" title="Kuala Lumpur, Malaysia (UTC+8)">
      {clock?.day?<Sun size={16} aria-hidden="true"/>:<Moon size={16} aria-hidden="true"/>}
      <span>KUL</span><time aria-label={clock ? `Kuala Lumpur, ${clock.kul} Malaysia time` : "Kuala Lumpur time"}>{clock?.kul ?? "--:--"}</time><span>MYT</span>
    </div>
  </div></header>
  <RecruiterDock active={active} closeMenu={()=>setMenu(false)}/>
 </>;
}
