"use client";
import { useEffect, useState } from "react";
import { BellRing, ListChecks, RotateCcw, Timer, Receipt } from "lucide-react";
import { Bp } from "./Bp";
import { usePrefersReducedMotion } from "./useInView";

// Signature: one RPM patient's two weeks of morning blood pressures, drawn on her
// alert-threshold bands. The last reading crosses into caution, and the sheet follows
// it through the platform: alert → worklist task → logged time → a locked billing code.
// Mirrors the MonitoringDemoSeeder story (Maria Alvarez, MRN-000041).

const SBP = [124, 121, 127, 126, 129, 131, 128, 133, 132, 135, 134, 137, 139, 142];
const X0 = 64, X1 = 524, Y0 = 20, Y1 = 200;
const sx = (i: number) => X0 + (i * (X1 - X0)) / (SBP.length - 1);
const sy = (s: number) => Y1 - ((s - 80) * (Y1 - Y0)) / 110;

const bands = [
  { from: 180, to: 190, fill: "rgba(214, 72, 64, .30)", label: "≥ 180 critical" },
  { from: 160, to: 180, fill: "url(#hatch)", label: "160–179 unclassified" },
  { from: 130, to: 160, fill: "rgba(214, 160, 70, .22)", label: "130–159 caution" },
  { from: 90, to: 130, fill: "rgba(80, 170, 115, .16)", label: "90–129 normal" },
  { from: 80, to: 90, fill: "rgba(214, 72, 64, .30)", label: "< 90 critical" },
];

// phase: 0 drawing readings · 1 caution reading · 2 alert · 3 task · 4 time · 5 code · 6 locked
const TIMELINE = [0, 2000, 2700, 3700, 4700, 6700, 7500];
const HOLD = 6000;

export function HeroSchematic() {
  const reduced = usePrefersReducedMotion();
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState(-1);
  const [shown, setShown] = useState(0);
  const [mins, setMins] = useState(0);

  useEffect(() => {
    if (reduced) { setPhase(6); setShown(SBP.length); setMins(22); return; }
    const timers: ReturnType<typeof setTimeout>[] = [];
    let tick: ReturnType<typeof setInterval> | undefined;
    setPhase(0); setShown(0); setMins(0);
    SBP.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), 300 + i * 115)));
    TIMELINE.forEach((t, p) => p > 0 && timers.push(setTimeout(() => setPhase(p), t)));
    timers.push(setTimeout(() => {
      let m = 0;
      tick = setInterval(() => { m += 1; setMins(m); if (m >= 22 && tick) clearInterval(tick); }, 70);
    }, TIMELINE[4] + 200));
    timers.push(setTimeout(() => setRun((r) => r + 1), TIMELINE[6] + HOLD));
    return () => { timers.forEach(clearTimeout); if (tick) clearInterval(tick); };
  }, [run, reduced]);

  const last = SBP.length - 1;
  const trend = SBP.map((s, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)} ${sy(s).toFixed(1)}`).join(" ");
  const progress = phase < 0 ? 0 : Math.min(100, (Math.max(phase, 0) / 6) * 100);
  const mm = String(mins).padStart(2, "0");

  const steps = [
    { p: 2, icon: BellRing, k: "Alert", v: "Caution · blood pressure", d: "SBP 142 is in the 130–159 band. Contact within 4 business hours.", m: "Due 12:12" },
    { p: 3, icon: ListChecks, k: "Worklist", v: "RPM: Outreach", d: "Urgent task for the enrollment's care manager, Noah Reyes, RN.", m: "Task.focus → Observation" },
    { p: 4, icon: Timer, k: "Time", v: "Phone call", d: "Interactive time logged against the RPM enrollment.", m: `00:${mm}:00` },
    { p: 5, icon: Receipt, k: "Billing", v: "99457", d: "RPM management, first 20 minutes. Month locked by the reviewer.", m: "22 min · interactive ✓" },
  ];

  return (
    <Bp dark className="sch blueprint" role="figure" aria-label="Animated drawing: a patient's blood pressure readings rise into the caution band, raising an alert that becomes a worklist task, then 22 minutes of logged phone time, then billing code 99457 in a locked month.">
      <div className="sch-head">
        <span className="t">Sheet A-01 · From reading to receipt</span>
        <button className="sch-replay" onClick={() => setRun((r) => r + 1)} aria-label="Replay the drawing">
          <RotateCcw size={12} strokeWidth={1.5} /> Replay
        </button>
      </div>

      <div className="sch-chart" aria-hidden="true">
        <svg viewBox="0 0 560 230">
          <defs>
            <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="7" height="7" fill="rgba(164,189,212,.05)" />
              <line x1="0" y1="0" x2="0" y2="7" stroke="rgba(164,189,212,.30)" strokeWidth="1.5" />
            </pattern>
          </defs>
          {bands.map((b) => (
            <rect key={b.label} x={X0 - 12} width={X1 - X0 + 24} y={sy(b.to)} height={sy(b.from) - sy(b.to)} fill={b.fill} />
          ))}
          {[90, 130, 160, 180].map((v) => (
            <g key={v}>
              <line x1={X0 - 12} x2={X1 + 12} y1={sy(v)} y2={sy(v)} stroke="rgba(164,189,212,.35)" strokeDasharray="2 4" />
              <text x={X0 - 18} y={sy(v) + 4} textAnchor="end" fill="#8fa6bd" fontSize="11" fontFamily="IBM Plex Mono, monospace">{v}</text>
            </g>
          ))}
          <text x={X0 - 18} y={14} textAnchor="end" fill="#8fa6bd" fontSize="10" fontFamily="IBM Plex Mono, monospace">SBP</text>
          {/* dimension line under the chart */}
          <g stroke="#a4bdd4" strokeWidth="1">
            <line x1={X0} x2={X1} y1={216} y2={216} />
            <line x1={X0} x2={X0} y1={211} y2={221} />
            <line x1={X1} x2={X1} y1={211} y2={221} />
          </g>
          <rect x={(X0 + X1) / 2 - 62} y={209} width={124} height={14} fill="#1b2b3c" />
          <text x={(X0 + X1) / 2} y={220} textAnchor="middle" fill="#a4bdd4" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">14 MORNING READINGS</text>

          <path d={trend} pathLength={1} className={`trend${phase >= 0 ? " is-on" : ""}`} fill="none" stroke="#a4bdd4" strokeWidth="1.25" key={`t${run}`} />
          {SBP.map((s, i) => (
            <circle
              key={`${run}-${i}`}
              className={`pt${i < shown ? " is-on" : ""}`}
              cx={sx(i)} cy={sy(s)} r={i === last ? 5.5 : 4}
              fill={s >= 130 ? "#f0c987" : "#e3ebf3"}
              stroke="#1b2b3c" strokeWidth="1.5"
            />
          ))}
          {phase >= 1 && (
            <circle className="ping" cx={sx(last)} cy={sy(SBP[last])} r="9" fill="none" stroke="#f0c987" strokeWidth="2" />
          )}
          <g className={`callout${phase >= 1 ? " is-on" : ""}`}>
            <path d={`M${sx(last) - 6} ${sy(SBP[last]) - 8} L${sx(last) - 26} 66 L${sx(last) - 40} 66`} fill="none" stroke="#f0c987" strokeWidth="1" />
            <rect x={sx(last) - 236} y={36} width={196} height={44} fill="#13202e" stroke="#f0c987" strokeWidth="1" />
            <text x={sx(last) - 226} y={54} fill="#fff" fontSize="13" fontWeight="600" fontFamily="Source Serif 4 Variable, Georgia, serif">142/91 mm[Hg] · today</text>
            <text x={sx(last) - 226} y={71} fill="#f0c987" fontSize="10" letterSpacing="1.2" fontFamily="Barlow, sans-serif" fontWeight="600">CAUTION · 4 BUSINESS HOURS</text>
          </g>
        </svg>
        <div className="sch-legend">
          <span><i style={{ background: "rgba(80,170,115,.45)" }} />Normal</span>
          <span><i style={{ background: "rgba(214,160,70,.6)" }} />Caution</span>
          <span><i style={{ background: "rgba(214,72,64,.6)" }} />Critical</span>
          <span><i style={{ background: "repeating-linear-gradient(135deg,#8fa6bd 0 2px,transparent 2px 5px)" }} />Unclassified: no alert</span>
        </div>
      </div>

      <div className="sch-flow">
        {steps.map((s) => {
          const Icon = s.icon;
          const on = phase >= s.p;
          const now = phase === s.p || (s.p === 5 && phase === 6);
          return (
            <div key={s.k} className={`sch-step${on ? " is-on" : ""}${now ? " is-now" : ""}${s.p === 5 && phase >= 6 ? " is-locked" : ""}`}>
              <span className="k"><Icon size={13} strokeWidth={1.5} />{s.k}</span>
              <span className="v">{s.v}</span>
              <span className="d">{s.d}</span>
              <span className="m">{s.m}</span>
              {s.p === 5 && <span className="sch-stamp">Locked</span>}
            </div>
          );
        })}
      </div>

      <div className="sch-dim" aria-hidden="true">
        <span>Reading</span>
        <span className="line"><span className="fill" style={{ ["--p" as string]: `${progress}%` }} /></span>
        <span>Receipt</span>
      </div>
    </Bp>
  );
}
