"use client";

import { Entering } from "./PortfolioEntrance";
import { useContext, useEffect, useRef, useState } from "react";
import { Heart, Pause, Play, Terminal } from "lucide-react";

export default function DeskScene({ onClock }: { onClock: (value: { kul: string; day: boolean }) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const lastTime = useRef("");
  const [away,setAway] = useState(false);
  const [paused, setPaused] = useState(false);
  const entering = useContext(Entering);
  const stopped = entering || paused || away;
  const [pets, setPets] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reaction = playing ? ["Purr…", "Mew!", "Bug found!"][(pets - 1) % 3] : "";
  const pet = () => {
    frame.current?.contentWindow?.postMessage({ pet: true }, location.origin);
    setPets(n => n + 1);
    setPlaying(true);
  };
  useEffect(() => {
    if (!pets) return;
    const timer = setTimeout(() => setPlaying(false), 1850);
    return () => clearTimeout(timer);
  }, [pets]);
  useEffect(() => {
    function receiveTime(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow || event.origin !== location.origin) return;
      const { kul, day } = event.data ?? {};
      if (typeof kul === "string" && /^\d{2}:\d{2}$/.test(kul) && typeof day === "boolean") {
        if (lastTime.current === kul) return;
        lastTime.current = kul;
        document.documentElement.dataset.light = day ? "day" : "night";
        onClock({ kul, day });
      }
    }
    window.addEventListener("message", receiveTime);
    return () => window.removeEventListener("message", receiveTime);
  }, [onClock]);
  useEffect(() => {
    const desk = frame.current;
    if (!desk || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setAway(!entry.isIntersecting);
    });
    observer.observe(desk);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ pauseDesk: stopped }, location.origin);
  }, [stopped]);
  return <div className="desk">
    <div className="desk-window">
      <div className="window-bar">
        <span className="lights" aria-hidden="true"/>
        <span><Terminal size={16} aria-hidden="true"/> hana@kl ~ /desk</span>
        <button className="pause" onClick={() => setPaused(value => !value)}
          aria-label={paused ? "Resume desk animation" : "Pause desk animation"}
          title={paused ? "Resume animation" : "Pause animation"}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
      </div>
      <div className="scene">
        <iframe ref={frame} src="/desk.html" tabIndex={-1}
          title="Hana’s desk overlooking Kuala Lumpur, with three monitors and a ginger cat"
          onLoad={event => event.currentTarget.contentWindow?.postMessage({ pauseDesk: stopped }, location.origin)}/>
        <button className="kitten" aria-label="Pet the cat" onClick={pet}>
          <span className="cat-hint">Pet the cat
            <svg viewBox="0 0 54 34" aria-hidden="true"><path d="M2 26Q38 35 48 3m-11 5 12-6 2 13"/></svg>
          </span>
          <span role="status" className="sr-only">{reaction}</span>
          {playing && <span key={pets} className="pounce" aria-hidden="true">
            <span className="reaction">{reaction}</span>
            <Heart size={19} fill="currentColor"/>
          </span>}
        </button>
      </div>
    </div>
    <svg className="sparkles" viewBox="0 0 58 66" aria-hidden="true" fill="currentColor">
      <path d="M34 1h5v11h5v5h10v5H44v5h-5v11h-5V27h-5v-5H19v-5h10v-5h5z"/>
      <path d="M9 33h4v8h7v4h-7v8H9v-8H2v-4h7zM40 52h4v4h4v4h-4v4h-4v-4h-4v-4h4z"/>
    </svg>
  </div>;
}
