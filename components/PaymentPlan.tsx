"use client";

import { useRef, useState } from "react";
import { Check, CircleAlert, Clock3, MousePointerClick, WifiOff, CreditCard, ClipboardCheck, ChevronRight } from "lucide-react";

const cases = [
  {
    name: "Double tap", Icon: MousePointerClick, Result: Check, status: "Payment complete",
    action: "Tap Pay twice before the first request finishes.",
    expected: "Show one receipt. Never charge twice.",
    evidence: "Match the receipt ID to one successful charge in the log.",
    summary: "Successful charges", count: "1",
  },
  {
    name: "Lost connection", Icon: WifiOff, Result: Clock3, status: "Checking payment",
    action: "Go offline just after sending payment. Reconnect and reopen the app.",
    expected: "Show a pending payment. Don’t ask the user to pay again.",
    evidence: "Match the final status in the app to the original transaction ID.",
    summary: "Extra payment attempts", count: "0",
  },
  {
    name: "Card declined", Icon: CreditCard, Result: CircleAlert, status: "Card declined",
    action: "Pay with a test card set to decline.",
    expected: "Explain the decline and keep the order open for another card.",
    evidence: "Check that the order stays unpaid and no success notification goes out.",
    summary: "Successful charges", count: "0",
  },
];

export default function PaymentPlan() {
  const [selected, setSelected] = useState(0);
  const test = cases[selected];
  const result = useRef<HTMLDivElement>(null);
  const scenarios = useRef<HTMLDivElement>(null);
  function selectCase(index: number) {
    setSelected(index);
    if (!window.matchMedia("(max-width: 960px)").matches) return;
    requestAnimationFrame(() => {
      const buttons = scenarios.current;
      const panel = result.current;
      if (!buttons || !panel) return;
      // Keep all scenarios in view, even when the result is taller than the phone.
      const padding = getComputedStyle(document.documentElement);
      const spaceAbove = buttons.getBoundingClientRect().top - parseFloat(padding.scrollPaddingTop);
      const overflow = panel.getBoundingClientRect().bottom - innerHeight + parseFloat(padding.scrollPaddingBottom);
      const shift = Math.min(spaceAbove, overflow);
      if (shift > 0) window.scrollBy({top: shift});
    });
  }
  return <section id="payment-test" className="plan" aria-label="Sample payment test plan">
    <div className="window-bar">
      <span className="lights" aria-hidden="true"/>
      <span><ClipboardCheck size={16}/> payments.test</span>
      <span>Example</span>
    </div>
    <div className="plan-grid">
      <div>
        <h3>What if a payment goes wrong?</h3>
        <p>Choose a scenario to see what I’d test.</p>
        <div ref={scenarios} className="scenarios" role="group" aria-label="Payment scenario">
          {cases.map(({name,Icon},i)=><button key={name} aria-pressed={i===selected} onClick={()=>selectCase(i)}>
            <Icon size={18}/><span>{name}</span><ChevronRight size={17}/>
          </button>)}
        </div>
      </div>
      <div ref={result} className="case-detail" aria-live="polite" aria-atomic="true">
        <div key={selected}>
          <div className="receipt" data-case={selected}><test.Result size={20}/>{test.status}<span>{test.summary} <b>{test.count}</b></span></div>
          <dl>
            <dt>Test step</dt><dd>{test.action}</dd>
            <dt>Expected result</dt><dd>{test.expected}</dd>
            <dt>How I’d verify it</dt><dd>{test.evidence}</dd>
          </dl>
        </div>
      </div>
    </div>
  </section>;
}
