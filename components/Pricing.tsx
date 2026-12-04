"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Bp } from "./Bp";
import { plans, planCost, type Plan } from "@/lib/content";
import { demoHref } from "@/site.config";

const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

// Tween a number for the calculator's totals (240ms ease-out, like the app).
function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 240);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = a + (target - a) * e;
      setV(cur);
      from.current = cur;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

function Amount({ value }: { value: number }) {
  const v = useTween(value);
  return <span className="amt">{fmt(v)}</span>;
}

// CCM 99490 national rate for CY 2026 (from the pricing analysis), used only for the context line.
const CCM_RATE = 66.13;

export function Pricing() {
  const [patients, setPatients] = useState(180);
  const [annual, setAnnual] = useState(false);
  const [needsPractice, setNeedsPractice] = useState(false);
  const max = 3000;

  const disc = annual ? 0.9 : 1;
  const costs = plans.map((p) => ({ p, cost: planCost(p.id, patients) * disc }));
  const eligible = costs.filter(({ p }) => !(needsPractice && p.id === "starter"));
  const best = eligible.reduce((a, b) => (b.cost < a.cost ? b : a));
  const collections = patients * CCM_RATE * 0.75;
  const share = (best.cost / collections) * 100;

  return (
    <>
      <div className="plans">
        {plans.map((p: Plan, i) => (
          <Bp key={p.id} className={`plan${p.id === "practice" ? " is-feat" : ""}${best.p.id === p.id ? " is-best" : ""}`}>
            <div className="plan-top">
              <span className="eyebrow" style={p.id === "practice" ? { color: "var(--color-accent-300)" } : undefined}>
                {p.id === "practice" ? "Most practices" : i === 0 ? "To start" : "For groups"}
              </span>
              {best.p.id === p.id && <span className="tag tag-accent">Best for {patients.toLocaleString()} patients</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="for">{p.for}</p>
            <div className="price">
              {p.from && <span className="from">from</span>}
              <b>{fmt(p.minimum * disc)}</b>
              <span>/ month{annual ? ", billed yearly" : ""}</span>
            </div>
            <div className="plan-meter">
              <div><b>{p.included}</b>active patients included</div>
              <div><b>{p.extra.split(",")[0]}</b>per extra patient{p.extra.includes(",") ? `, ${p.extra.split(", ")[1]}` : ""}</div>
            </div>
            <ul className="plan-list">
              {p.inherits && <li className="inherit"><Check size={15} strokeWidth={1.5} />{p.inherits}</li>}
              {p.features.map((f) => <li key={f}><Check size={15} strokeWidth={1.5} />{f}</li>)}
            </ul>
            <a className={`btn${p.id === "practice" ? " btn-primary" : ""}`} href={`${demoHref}${encodeURIComponent(` (${p.name})`)}`}>{p.cta}</a>
          </Bp>
        ))}
      </div>

      {/*<div className="calc">
        <div className="calc-in">
          <span className="eyebrow">Estimate your month</span>
          <h3>How many active patients do you expect?</h3>
          <div className="calc-n">
            <output htmlFor="patients">{patients.toLocaleString()}</output>
            <span>active patients a month</span>
          </div>
          <div>
            <label htmlFor="patients" className="sr-only">Active patients a month</label>
            <input
              id="patients"
              className="range"
              type="range"
              min={10}
              max={max}
              step={10}
              value={patients}
              onChange={(e) => setPatients(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((patients - 10) / (max - 10)) * 100}%` }}
            />
            <div className="range-scale"><span>10</span><span>1,000</span><span>2,000</span><span>3,000</span></div>
          </div>
          <div className="seg" role="group" aria-label="Billing period">
            <button aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly, 10% off</button>
          </div>
          <label className="check">
            <input type="checkbox" checked={needsPractice} onChange={(e) => setNeedsPractice(e.target.checked)} />
            We need remote monitoring, the portal or the FHIR API
          </label>
        </div>
        <div className="calc-out">
          <span className="eyebrow">Your monthly cost</span>
          <div className="calc-rows">
            {costs.map(({ p, cost }) => {
              const na = needsPractice && p.id === "starter";
              return (
                <div key={p.id} className={`calc-row${best.p.id === p.id ? " is-best" : ""}${na ? " is-na" : ""}`}>
                  <span className="nm">{p.name}{best.p.id === p.id && <span className="tag tag-accent">Lowest</span>}</span>
                  <Amount value={cost} />
                  <span className="bd">
                    {na
                      ? "Doesn't include monitoring, the portal or the FHIR API"
                      : patients <= p.included
                        ? `Minimum covers up to ${p.included} patients`
                        : `${fmt(p.minimum * disc)} + ${(patients - p.included).toLocaleString()} extra patients`}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="calc-roi">
            For scale: if {patients.toLocaleString()} patients were all in CCM and three in four months were billable at the
            2026 national rate for 99490 (${CCM_RATE}), that's about <b>{fmt(collections)}</b> in collections, and{" "}
            <b>{best.p.name}</b> would be <b>{share.toFixed(1)}%</b> of it. Your rates and mix will differ.
          </p>
        </div>
      </div>*/}
    </>
  );
}
