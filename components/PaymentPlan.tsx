"use client";

import { useRef, useState } from "react";
import { Check, CircleAlert, Clock3, MousePointerClick, WifiOff, CreditCard, ClipboardCheck, ChevronRight } from "lucide-react";

const cases = [
  {
    name: "Double tap", Icon: MousePointerClick, Result: Check, status: "Payment complete",
    action: "Tap Pay twice before the first request finishes.",
    expected: "Show one receipt. The second tap must never create another charge.",
    evidence: "Match the receipt ID to a single successful charge in the transaction log.",
    summary: "Successful charges", count: "1",
  },
  {
    name: "Lost connection", Icon: WifiOff, Result: Clock3, status: "Checking payment",
    action: "Disconnect after the request leaves the phone, then reopen the app online.",
    expected: "Show a pending state until the result is known. Don’t ask the user to pay again.",
    evidence: "Check that the app fetches the original transaction status and displays the final result.",
    summary: "Extra payment attempts", count: "0",
  },
  {
    name: "Card declined", Icon: CreditCard, Result: CircleAlert, status: "Card declined",
    action: "Submit a payment with a test card configured to decline.",
    expected: "Explain the decline and let the user choose a different card without losing the order.",
    evidence: "Check that the order stays unpaid and no success notification goes out.",
    summary: "Successful charges", count: "0",
  },
];

export default function PaymentPlan() {
  const [selected, setSelected] = useState(0);
  const test = cases[selected];
  const result = useRef<HTMLDivElement>(null);
  function selectCase(index: number) {
    setSelected(index);
    if (!window.matchMedia("(max-width: 960px)").matches) return;
    requestAnimationFrame(() => {
      const panel = result.current;
      const bottom = document.querySelector(".dock")?.getBoundingClientRect().top ?? innerHeight;
      if (panel && panel.getBoundingClientRect().bottom > bottom) {
        panel.scrollIntoView({block:"nearest"});
      }
    });
  }
  return <section className="plan" aria-label="Sample payment test plan">
    <div className="window-bar">
      <span className="lights" aria-hidden="true"/>
      <span><ClipboardCheck size={16}/> payments.test</span>
      <span>Example</span>
    </div>
    <div className="plan-grid">
      <div>
        <h3>What if a payment goes wrong?</h3>
        <p>Choose a scenario to see what I’d test.</p>
        <div className="scenarios" role="group" aria-label="Payment scenario">
          {cases.map(({name,Icon},i)=><button key={name} aria-pressed={i===selected} onClick={()=>selectCase(i)}>
            <Icon size={18}/>{name}<ChevronRight size={17}/>
          </button>)}
        </div>
      </div>
      <div ref={result} className="case-detail" aria-live="polite" aria-atomic="true">
        <div key={selected}>
          <div className="receipt"><test.Result size={20}/>{test.status}<span>{test.summary} <b>{test.count}</b></span></div>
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
