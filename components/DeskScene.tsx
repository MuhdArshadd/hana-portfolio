"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { Entering } from "./PortfolioEntrance";
import { Heart } from "lucide-react";

export default function DeskScene({ onClock }: { onClock: (value: { kul: string; day: boolean }) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [away,setAway] = useState(false);
  const entering = useContext(Entering);
  const stopped = entering || away;
  const [pets, setPets] = useState(0);
  const [playing, setPlaying] = useState(false);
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
    <iframe ref={frame} src="/desk.html" title="Hana in a rose hijab typing at three monitors overlooking Kuala Lumpur as a ginger cat walks in, watches and washes her face"
      onLoad={event => event.currentTarget.contentWindow?.postMessage({ pauseDesk: stopped }, location.origin)}/>
    <button className="kitten" aria-label="Play with the desk kitten" onClick={pet}>
      {playing && <span key={pets} className="pounce" aria-hidden="true">
        <span className="reaction">{["Purr…","Mew!","Bug found!"][(pets-1)%3]}</span>
        <Heart size={19} fill="currentColor"/>
      </span>}
    </button>
    <button className="cat-hint" onClick={pet}>Pet the cat
      <svg viewBox="0 0 54 34" aria-hidden="true"><path d="M2 26Q38 35 48 3m-11 5 12-6 2 13"/></svg>
    </button>
  </div>;
}
