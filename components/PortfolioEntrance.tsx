"use client";

import { createContext, useEffect, useRef, useState } from "react";

export const Entering = createContext(false);

export default function PortfolioEntrance({ children }: { children: React.ReactNode }) {
  const [entering, setEntering] = useState(true);
  const overlay = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!entering) return;
    // Follow the animation already running since first paint, including a late hydration.
    const animation = overlay.current?.getAnimations()[0];
    const page = content.current;
    if (!animation || !page) {
      setEntering(false);
      return;
    }

    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    page.inert = true;
    function finish() {
      setEntering(false);
    }
    animation.addEventListener("finish", finish);
    animation.addEventListener("cancel", finish);
    if (animation.playState === "finished") finish();
    return () => {
      animation.removeEventListener("finish", finish);
      animation.removeEventListener("cancel", finish);
      page.inert = false;
      document.body.style.overflow = overflow;
    };
  }, [entering]);

  return <>
    {entering && <div className="welcome-overlay" ref={overlay}>
      <div className="welcome-window" role="status" aria-live="polite">
        <div className="welcome-title">
          <span>Loading...</span><span aria-hidden="true">♡</span>
        </div>
        <div className="welcome-body">
          <p>Preparing Hana’s little corner...</p>
          <div className="welcome-progress" aria-hidden="true">
            <div className="welcome-progress-fill"/>
          </div>
          <span className="welcome-caption">a little care in every detail</span>
        </div>
      </div>
    </div>}
    <div ref={content} className="portfolio-content">
      <Entering.Provider value={entering}>{children}</Entering.Provider>
    </div>
  </>;
}
