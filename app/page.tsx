"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Linkedin, Plus, MapPin, GraduationCap, Award, Heart, BriefcaseBusiness, Terminal, ListChecks, Database, UsersRound, Check, FileText } from "lucide-react";
import Navigation from "@/components/Navigation";
import DeskScene from "@/components/DeskScene";
import PaymentPlan from "@/components/PaymentPlan";
import { projects, skills, awards, linkedin, resumeUrl } from "@/lib/content";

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

function Chapter({n,children}:{n:string;children:React.ReactNode}) {
  return <div className="chapter"><span>{n}</span>{children}</div>;
}
export default function Home() {
 const [clock,setClock] = useState<{kul:string;day:boolean} | null>(null);
 return <div className="journal">
  <Navigation clock={clock}/>
  <main>
    <section id="home" className="hero" tabIndex={-1}>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="script hello">Hello, I’m <Heart size={23} aria-hidden="true"/></p>
          <h1>Hana <em>Humaira<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 16Q132 -4 296 8Q205 7 100 18" />
          </svg></em><span>.</span></h1>
          <h2>Software Quality Assurance Engineer</h2>
          <p className="lead">I test mobile and web apps. When you tap “Pay,” I check that your receipt matches the transaction log.</p>
          <p className="location"><BriefcaseBusiness size={16}/> Beyondsoft Malaysia <span/><MapPin size={16}/> Remote · APAC</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View my work <ArrowDown size={17}/></a>
            <a className="btn" href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={15}/></a>
          </div>
          <a href="#payment-test" className="down"><ListChecks size={19}/> See how I test a payment <ArrowDown size={16}/></a>
        </div>
        <DeskScene onClock={setClock}/>
      </div>
    </section>
    <section id="about" className="about">
      <div className="wrap bio">
        <figure className="polaroid"><img src="/journal/morning.webp" alt="A coffee, notebook and sleeping cat beside a laptop" width="820" height="1025" loading="lazy"/><figcaption className="script">A little corner of my world ♡</figcaption></figure>
        <div className="terminal">
          <FileBar name="01 / About"/>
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
          <details className="project-notes" onToggle={event => {
            const notes = event.currentTarget;
            if (!notes.open) return;
            const padding = getComputedStyle(document.documentElement);
            const available = innerHeight - parseFloat(padding.scrollPaddingTop) - parseFloat(padding.scrollPaddingBottom);
            notes.scrollIntoView({block: notes.offsetHeight > available ? "start" : "nearest"});
          }}>
            <summary className="notes">
              <span><span className="closed-label">Read project notes</span><span className="open-label">Close notes</span><span className="sr-only"> for {p.name}</span></span>
              <Plus size={18} aria-hidden="true"/>
            </summary>
            <div>
              <h4>My contribution</h4><p>{p.contribution}</p>
              <h4>Project context</h4><p>{p.detail}</p>
              <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
            </div>
          </details>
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
