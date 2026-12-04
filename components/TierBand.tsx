"use client";
import { useEffect, useState } from "react";
import { Bp } from "./Bp";
import { useInView, usePrefersReducedMotion } from "./useInView";

// Systolic blood pressure tiers as shipped (SOP defaults: 2025 AHA/ACC, Penn Medicine RPM protocol).
const MIN = 70, MAX = 200;
const segs = [
  { from: 70, to: 90, cls: "tb-cl", label: "Critical" },
  { from: 90, to: 130, cls: "tb-n", label: "Normal" },
  { from: 130, to: 160, cls: "tb-c", label: "Caution" },
  { from: 160, to: 180, cls: "tb-u", label: "Unclassified" },
  { from: 180, to: 200, cls: "tb-ch", label: "Critical" },
];
const ticks = [90, 130, 160, 180];
const samples = [
  { v: 124, lvl: "Normal", what: "Stored and charted. No alert.", color: "#50aa73" },
  { v: 142, lvl: "Caution", what: "Alert with an urgent outreach task. Contact within 4 business hours.", color: "#d6a046" },
  { v: 168, lvl: "Unclassified", what: "The protocol leaves 160–179 undefined, so no alert fires. The editor shows the gap so your clinical lead can assign it.", color: "#8fa6bd" },
  { v: 186, lvl: "Critical", what: "Stat task and a notification to everyone who can act. Contact within 1 hour; after hours, advise 911.", color: "#e0574f" },
  { v: 86, lvl: "Critical low", what: "Below 90 is critical too. Symptoms reported with any reading make it critical, whatever the number.", color: "#e0574f" },
];
const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

export function TierBand() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(1);

  useEffect(() => {
    if (!inView || reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % samples.length), 3200);
    return () => clearInterval(t);
  }, [inView, reduced]);

  const s = samples[i];
  return (
    <Bp dark className="tier" ref={ref}>
      <div className="tier-head">
        <h3>Systolic blood pressure</h3>
        <span className="mono" style={{ color: "var(--bp-muted)" }}>bp.sbp · mm[Hg] · LOINC 8480-6</span>
      </div>
      <div style={{ position: "relative", marginTop: 40 }}>
        <div className="tier-marker" style={{ left: `${pct(s.v)}%` }} aria-hidden="true">
          <b>{s.v}</b>
          <i />
        </div>
        <div className="tier-band" aria-hidden="true">
          {segs.map((g) => (
            <div key={g.from} className={g.cls} style={{ width: `${((g.to - g.from) / (MAX - MIN)) * 100}%` }}>{g.label}</div>
          ))}
        </div>
        <div className="tier-ticks" aria-hidden="true">
          {ticks.map((t) => <span key={t} style={{ left: `${pct(t)}%` }}>{t}</span>)}
        </div>
      </div>
      <div className="tier-out" style={{ ["--res" as string]: s.color }} aria-live="polite">
        <span className="lvl">{s.v} · {s.lvl}</span>
        <span className="what">{s.what}</span>
      </div>
      <div className="tier-layers">
        <div><b>Protocol default</b>Published guidelines, in code. Corrections reach everyone who didn't change them.</div>
        <div><b>Your organization</b>Only the values you change, plus working hours, the nurse line and the alert window.</div>
        <div><b>The patient</b>Personal overrides and profiles like COPD or rate control, saved with the provider's order.</div>
      </div>
    </Bp>
  );
}
