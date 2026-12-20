"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Menu, X, Linkedin, Sun, Moon, Plus, Minus, MapPin, GraduationCap, Award, Heart, House, BriefcaseBusiness, FolderOpen, CodeXml, Send, Terminal, ListChecks, Database, UsersRound, Check, FileText } from "lucide-react";
import DeskScene from "@/components/DeskScene";
import PaymentPlan from "@/components/PaymentPlan";
import { projects, skills, awards, linkedin, resumeUrl } from "@/lib/content";

const nav = ["Home", "About", "Experience", "Projects", "Skills", "Achievements", "Contact"];
const dockItems = [
 {name:"Home", Icon:House},
 {name:"Experience", Icon:BriefcaseBusiness},
 {name:"Projects", Icon:FolderOpen},
 {name:"Skills", Icon:CodeXml},
 {name:"Contact", Icon:Send},
];

function RecruiterDock({active, closeMenu}:{active:string;closeMenu:()=>void}) {
 const current = active==="About" ? "Home" : active==="Achievements" ? "Skills" : active;
 return <div role="navigation" className="dock" aria-label="Quick links">
   {dockItems.map(({name,Icon})=><a key={name} href={"#"+name.toLowerCase()}
      onClick={closeMenu} aria-current={name===current?"location":undefined}>
     <Icon size={21} strokeWidth={1.9} aria-hidden="true"/>{name}
   </a>)}
 </div>;
}

function FileBar({name}:{name:string}) {
 return <div className="window-bar"><span className="lights" aria-hidden="true"/>
  <span>{name}</span><Heart size={15} aria-hidden="true"/>
 </div>;
}

function DeskCat(){
 return <svg className="desk-cat" viewBox="0 0 40 25" shapeRendering="crispEdges" aria-hidden="true">
   <path fill="#ef985e" d="M4 20V6h2V3h3v2h2v2h9V5h2V3h3v3h2v14h5v-2h3v-6h-2V9h4v2h2v9h-3v3H6v-3Z"/>
   <path fill="#fff0d4" d="M4 14h7v-2h5v2h5v3h5v6H6v-3H4Z"/>
   <path fill="#ae5244" d="M7 6h2v3H7zm15 0h2v3h-2zM13 7h2v3h-2zm4 0h2v3h-2zm-5 8h3v2h-3z"/>
   <path fill="#302136" d="M7 12h2v2H7zm10 0h2v2h-2zM1 16h6v1H1zm20 0h8v1h-8z"/>
   <path fill="#fff0d4" d="M31 7h4v4h-4zM1 21h8v4H1zm17 0h8v4h-8z"/>
 </svg>;
}

function Bloom() {
  return <svg aria-hidden="true" viewBox="0 0 40 40" className="bloom">
    {[0,72,144,216,288].map(angle=><ellipse key={angle} cx="20" cy="11" rx="7.2" ry="10" transform={`rotate(${angle} 20 20)`} fill="#e99288"/>)}
    <circle cx="20" cy="20" r="5" fill="#ffdf8b"/>
  </svg>;
}
function Chapter({n,children}:{n:string;children:React.ReactNode}) {
  return <div className="chapter"><span>{n}</span>{children}</div>;
}
export default function Home() {
 const [active,setActive] = useState("Home");
 const [menu,setMenu] = useState(false);
 const [clock,setClock] = useState<{kul:string;day:boolean} | null>(null);
 const [expanded,setExpanded] = useState("");
 useEffect(()=>{
   const sections=nav.map(name=>document.getElementById(name.toLowerCase()));
   const update=()=>{
     let current="Home";
     sections.forEach((el,i)=>{if(el && el.getBoundingClientRect().top<=Math.min(240,innerHeight*.35))current=nav[i]});
     if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)current="Contact";
     setActive(current);
   };
   const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};
   update();
   window.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update);
   window.addEventListener("keydown",escape);
   return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);window.removeEventListener("keydown",escape)};
 },[]);
 return <div className="journal" data-light={clock?.day?"day":"night"}>
  <a className="skip" href="#home">Skip to content</a>
  <header className={active==="Home"?"at-home":undefined}><div className="wrap head">
    <a className="logo" href="#home" onClick={()=>setMenu(false)}><Bloom/>Hana Humaira</a>
    <nav id="navigation" className={menu?"open":""} aria-label="Portfolio">
      {nav.map(name=><a key={name} className={name==="Contact"?"connect":""} aria-current={active===name?"location":undefined} href={"#"+name.toLowerCase()} onClick={()=>setMenu(false)}>{name==="Contact"?<>Let’s talk <ArrowUpRight size={16}/></>:name}</a>)}
    </nav>
    <div className="kul-clock" title="Kuala Lumpur, Malaysia (UTC+8)">
      {clock?.day?<Sun size={16} aria-hidden="true"/>:<Moon size={16} aria-hidden="true"/>}
      <span>KUL</span><time aria-label={clock ? `Kuala Lumpur, ${clock.kul} Malaysia time` : "Kuala Lumpur time"}>{clock?.kul ?? "--:--"}</time><span>MYT</span>
    </div>
    <button className="menu" aria-label={menu?"Close menu":"Open menu"} aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </div></header>
  <RecruiterDock active={active} closeMenu={()=>setMenu(false)}/>
  <main>
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="script hello">Hello, I’m <Heart size={23}/></p>
        <h1>Hana <em>Humaira</em><span>.</span></h1>
        <h2>Software Quality Assurance Engineer</h2>
        <p className="lead">I test mobile and web apps, from the first tap to the data behind it. I love finding the little things that make a big difference to users.</p>
        <div className="actions"><a className="btn primary" href="#projects">View my work <ArrowDown size={17}/></a><a className="btn" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={15}/></a></div>
        <p className="location"><MapPin size={15}/> Malaysia <span/> Beyondsoft Malaysia</p>
      </div>
      <DeskScene onClock={setClock}/>
      <a href="#about" className="down"><ArrowDown size={16}/> Scroll to explore</a>
    </section>
    <section id="about" className="about">
      <div className="wrap bio">
        <figure className="polaroid"><img src="/journal/morning.webp" alt="A coffee, notebook and sleeping cat beside a laptop" width="820" height="1025" loading="lazy"/><figcaption className="script">A little corner of my world ♡</figcaption></figure>
        <div className="terminal">
          <FileBar name="hana@portfolio  ~  about"/>
          <div className="terminal-body">
            <div className="prompt"><Terminal size={19}/> whoami</div>
            <h2>A soft spot for <em>solid software.</em></h2>
            <p>I started out building apps. Somewhere between designing screens and debugging them, I got curious about the moments when a product surprises its users.</p>
            <p>At Setel, I tested sign-in and payment flows on iOS, Android and the web. Today I’m a Software Test Engineer at Beyondsoft Malaysia, bringing a developer’s curiosity to QA.</p>
            <div className="degree"><GraduationCap/><div><strong>Computer Science · Software Development (Hons.)</strong><br/>Universiti Teknikal Malaysia Melaka · 2022–2026</div></div>
          </div>
        </div>
      </div>
    </section>

    <section id="experience" className="wrap block">
      <Chapter n="02">Experience</Chapter><h2>Where I’ve <em>worked.</em></h2>
      <div className="history">
        <article className="job"><div>Aug 2026 – Present <small>Remote · APAC</small></div><div><h3>Beyondsoft Malaysia</h3><strong>Software Test Engineer</strong></div></article>
        <article className="job"><div>Oct 2025 – Mar 2026 <small>Hybrid · Kuala Lumpur</small></div><div><h3>Setel</h3><strong>Software Quality Assurance Intern</strong>
          <ul><li>Tested sign-in and payment journeys on real devices and simulators, including exploratory and regression checks.</li><li>Reported edge cases in Jira and worked with developers to reproduce issues and verify fixes.</li><li>Checked API responses, transaction logs, database records and analytics events against what users saw.</li></ul></div></article>
      </div>
      <PaymentPlan/>
    </section>

    <section id="projects" className="work"><div className="wrap block">
      <Chapter n="03">Selected projects</Chapter><h2>From my <em>project journal.</em></h2>
      <div className="projects-grid">{projects.map(p=><article className="project-card" key={p.theme}>
        <FileBar name={p.theme+".app"}/>
        <div className="photo"><img src={`/journal/${p.theme}.webp`} alt="" width="1024" height="505" loading="lazy"/></div>
        <div className="project-info">
          <h3>{p.name}</h3><strong>{p.role}</strong><p>{p.description}</p>
          <button className="notes" aria-expanded={expanded===p.theme} aria-controls={p.theme} onClick={()=>setExpanded(expanded===p.theme?"":p.theme)}>{expanded===p.theme?<>Close notes <Minus size={18}/></>:<>Read project notes <Plus size={18}/></>}</button>
          <div id={p.theme} hidden={expanded!==p.theme}><p>{p.contribution}</p><p>{p.detail}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div>
        </div>
      </article>)}</div>
    </div></section>

    <section id="skills" className="wrap block"><Chapter n="04">Skills</Chapter><h2>Inside my <em>toolkit.</em></h2>
      <div className="toolkit">
        {skills.map((s,index)=>{
          const Icon=[ListChecks,Database,UsersRound][index];
          return <article className="skill-group" key={s.title}>
            <h3><Icon aria-hidden="true"/>{s.title}</h3>
            <ul>{s.items.map(t=><li key={t}><Check size={15}/>{t}</li>)}</ul>
          </article>
        })}
      </div>
    </section>
    <section id="achievements" className="wrap honors"><div><Chapter n="05">Achievements</Chapter><h2>A few proud <em>moments.</em></h2><p><GraduationCap size={22}/> Dean’s List · Four semesters at UTeM</p></div>
      <div>{awards.map(([award,event,year])=><article key={event}><Award/><div><strong>{award}</strong><p>{event}</p></div><time>{year}</time></article>)}</div>
    </section>
    <section id="contact" className="block">
      <div className="wrap contact-inner">
        <div><div className="prompt"><Terminal size={19}/> ./contact</div>
        <h2>Let’s talk <em>quality.</em></h2><p>Have a question about my work or a QA role in mind?</p></div>
        <div className="actions" id="resume">
          <a className="btn primary" href={linkedin} target="_blank" rel="noreferrer"><DeskCat/><Linkedin size={19}/>Connect on LinkedIn <ArrowUpRight size={17}/></a>
          {resumeUrl&&<a className="btn" href={resumeUrl} download>Download résumé <FileText size={17}/></a>}
        </div>
      </div>
    </section>
  </main>
  <footer className="wrap"><span>© {new Date().getFullYear()} Hana Humaira</span><a href="#home">Back to top <ArrowUp size={16}/></a></footer>
 </div>;
}
