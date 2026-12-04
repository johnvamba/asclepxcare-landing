// Product screens redrawn in the app's own components (design system 1.0).
// Names and numbers are synthetic demo data.
import type { ReactNode } from "react";
import {
  Activity, Check, ClipboardList, HeartPulse, LayoutDashboard, ListChecks, MessageSquare,
  Pause, Phone, Play, Plus, Receipt, Send, Lock, Users, ShieldCheck, Link2,
} from "lucide-react";

const ic = { size: 17, strokeWidth: 1.5 } as const;

type RailKey = "dash" | "patients" | "work" | "plans" | "mon" | "bill" | "ref";
const rail: { k: RailKey; I: typeof Users; badge?: string }[] = [
  { k: "dash", I: LayoutDashboard },
  { k: "patients", I: Users },
  { k: "work", I: ListChecks, badge: "12" },
  { k: "plans", I: ClipboardList },
  { k: "mon", I: Activity, badge: "1" },
  { k: "bill", I: Receipt },
  { k: "ref", I: Send },
];

export function MockFrame({ url, on, children }: { url: string; on: RailKey; children: ReactNode }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="url">{url}</span>
      </div>
      <div className="mock-body">
        <div className="mock-rail">
          {rail.map(({ k, I, badge }) => (
            <span key={k} className={k === on ? "on" : ""}>
              <I {...ic} />
              {badge && (k === "mon" || k === on) ? <b>{badge}</b> : null}
            </span>
          ))}
        </div>
        <div className="mock-main">{children}</div>
      </div>
    </div>
  );
}

function Kpis({ items }: { items: [string, string][] }) {
  return (
    <div className="mock-kpis">
      {items.map(([v, l]) => (
        <div key={l} className="mock-kpi"><b>{v}</b><span>{l}</span></div>
      ))}
    </div>
  );
}

/* ---------------- Worklist ---------------- */
export function WorklistMock() {
  const rows = [
    { t: "TCM: Contact the patient within 2 business days", p: "Harold Becker", pr: ["Urgent", "tag-urgent"], due: "Fri Nov 13", sel: true },
    { t: "RPM: Outreach after a caution reading", p: "Maria Alvarez", pr: ["Urgent", "tag-urgent"], due: "Today 12:12" },
    { t: "CCM: Monthly care-plan review", p: "James Okafor", pr: ["Routine", ""], due: "Fri Nov 13" },
    { t: "BHI: Repeat PHQ-9", p: "Rosa Delgado", pr: ["Routine", ""], due: "Wed Nov 18" },
    { t: "Close the loop: food bank referral", p: "Lin Wei", pr: ["Overdue", "tag-stat"], due: "Yesterday" },
  ];
  return (
    <MockFrame url="/worklist?view=mine" on="work">
      <div className="mock-h">
        <div><h4>Worklist</h4><span className="sub">My tasks · queue: Nurses · Northside Clinic</span></div>
        <span className="mbtn"><Plus size={13} strokeWidth={1.5} />New task</span>
      </div>
      <Kpis items={[["12", "My open tasks"], ["7", "Nurse queue"], ["2", "Overdue"], ["1h 46m", "Logged today"]]} />
      <div className="mock-split">
        <table className="mtable">
          <thead><tr><th>Task</th><th className="hide-sm">Priority</th><th>Due</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.t} className={r.sel ? "sel" : ""}>
                <td><span className="who">{r.t}</span><span className="sm">{r.p}</span></td>
                <td className="hide-sm"><span className={`tag ${r.pr[1]}`}>{r.pr[0]}</span></td>
                <td style={{ whiteSpace: "nowrap" }}>{r.due}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mpanel">
          <span className="lab">Task · in progress</span>
          <h5>TCM: Contact the patient within 2 business days</h5>
          <span className="sm muted" style={{ fontSize: 11.5 }}>Discharged Wed Nov 11 (holiday) · contact due Fri Nov 13</span>
          <div className="mtimer"><span className="status s-info" style={{ fontSize: 11 }}>Phone · interactive</span><b>00:07:41</b><Pause size={15} strokeWidth={1.5} /></div>
          <div className="mcheck done"><i><Check size={10} color="#fff" strokeWidth={3} /></i><span>Discharge summary received</span></div>
          <div className="mcheck done"><i><Check size={10} color="#fff" strokeWidth={3} /></i><span>Review discharge medications</span></div>
          <div className="mcheck"><i /><span>Book face-to-face visit by Nov 25</span></div>
          <div className="mcheck"><i /><span>Document the contact</span></div>
          <div style={{ display: "flex", gap: 6, marginTop: 4 }}><span className="mbtn p">Mark done</span><span className="mbtn">Put on hold</span></div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ---------------- Care plan ---------------- */
export function CarePlanMock() {
  const goals = [
    { t: "Systolic BP below 130", c: "LOINC 8480-6 · < 130 mm[Hg]", s: ["In progress", "s-warning"] },
    { t: "HbA1c below 7.0%", c: "LOINC 4548-4 · < 7.0 %", s: ["Achieved", "s-success"] },
    { t: "Lose 5% of body weight", c: "LOINC 29463-7 · 88 → 83.6 kg", s: ["In progress", "s-warning"] },
  ];
  return (
    <MockFrame url="/patients/41/care-plans/7" on="plans">
      <div className="mock-h">
        <div><h4>Hypertension &amp; type 2 diabetes</h4><span className="sub">Maria Alvarez · MRN-000041 · care manager Noah Reyes, RN</span></div>
        <span className="status s-success">Published v3</span>
      </div>
      <div className="mlayers">
        <div><b>Library</b>Hypertension</div>
        <div><b>Organization</b>Northside variant</div>
        <div><b>Patient group</b>Diabetes, 65+</div>
        <div className="on"><b>Patient</b>2 edits, with reasons</div>
      </div>
      <div className="mock-split">
        <div className="mpanel">
          <span className="lab">Goals</span>
          {goals.map((g) => (
            <div key={g.t} className="mgoal">
              <span className="t">{g.t}</span>
              <span className={`status ${g.s[1]}`} style={{ fontSize: 11.5 }}>{g.s[0]}</span>
              <span className="c">{g.c}</span>
            </div>
          ))}
        </div>
        <div className="mpanel">
          <span className="lab">Activities</span>
          <div className="mcheck"><ListChecks size={14} strokeWidth={1.5} /><span>Review the BP log · monthly task</span></div>
          <div className="mcheck"><Send size={14} strokeWidth={1.5} /><span>Diabetic eye exam · referral</span></div>
          <div className="mcheck"><HeartPulse size={14} strokeWidth={1.5} /><span>Walk 30 min, 5 days a week · self-care</span></div>
          <span className="lab" style={{ marginTop: 6 }}>Version v3</span>
          <span className="mono" style={{ fontSize: 11, color: "var(--color-text-muted)" }}>SHA-256 9f2c…e41a · shared Nov 3</span>
          <div style={{ display: "flex", gap: 6 }}><span className="mbtn">Patient PDF</span><span className="mbtn p">Publish v4</span></div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ---------------- Alert queue ---------------- */
export function AlertsMock() {
  const rows = [
    { s: ["Critical", "s-critical"], what: "Weight +3.6 lb overnight", p: "Harold Becker · RPM, heart failure", due: "41 min", act: "I'm on it" },
    { s: ["Caution", "s-warning"], what: "BP 142/91 mm[Hg]", p: "Maria Alvarez · RPM", due: "12:12", act: "I'm on it" },
    { s: ["Pattern", "s-info"], what: "BP: 8 of the last 10 above 130/80", p: "Maria Alvarez · RPM", due: "Tomorrow 08:12", act: "I'm on it" },
    { s: ["Caution", "s-warning"], what: "Fasting glucose 162 mg/dL", p: "James Okafor · CCM + RPM", due: "15:40", act: "Resolve" },
  ];
  return (
    <MockFrame url="/monitoring" on="mon">
      <div className="mock-h">
        <div><h4>Alerts</h4><span className="sub">Critical first, then by contact deadline · updates live</span></div>
        <span className="mbtn">Alert thresholds</span>
      </div>
      <Kpis items={[["1", "Critical"], ["3", "Caution & pattern"], ["0", "Overdue"], ["42", "Devices in use"]]} />
      <table className="mtable">
        <thead><tr><th>Severity</th><th>Reading</th><th className="hide-sm">Contact by</th><th /></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.what}>
              <td><span className={`status ${r.s[1]}`}>{r.s[0]}</span></td>
              <td><span className="who">{r.what}</span><span className="sm">{r.p}</span></td>
              <td className="hide-sm mono">{r.due}</td>
              <td><span className="mbtn">{r.act}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mpanel" style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Phone size={16} strokeWidth={1.5} />
        <span style={{ fontSize: 12 }}>After hours, critical alerts tell the patient to call 911 and page the 24-hour nurse line.</span>
      </div>
    </MockFrame>
  );
}

/* ---------------- Billing worksheet ---------------- */
export function WorksheetMock() {
  const rows = [
    { p: "Maria Alvarez", prog: "RPM", min: 22, max: 60, marks: [20, 40], code: "99457", st: ["Ready", "s-success"] },
    { p: "James Okafor", prog: "CCM", min: 47, max: 60, marks: [20, 40], code: "99490 + 99439", st: ["Ready", "s-success"] },
    { p: "Rosa Delgado", prog: "BHI", min: 14, max: 60, marks: [20], code: "—", st: ["6 min short", "s-warning"] },
    { p: "Lin Wei", prog: "PCM", min: 31, max: 60, marks: [30], code: "99426", st: ["No consent", "s-critical"] },
    { p: "Harold Becker", prog: "TCM", min: 0, max: 0, marks: [], code: "99495", st: ["2 of 3 milestones", "s-info"] },
  ];
  return (
    <MockFrame url="/time/worksheet?month=2026-11" on="bill">
      <div className="mock-h">
        <div><h4>Billing worksheet · November 2026</h4><span className="sub">Suggested from logged time, consent, milestones and program exclusions</span></div>
        <span className="mbtn p"><Lock size={13} strokeWidth={1.5} />Lock November</span>
      </div>
      <Kpis items={[["38", "Ready"], ["4", "Blocked"], ["3", "Tracked only"], ["$9,412", "Estimate at fee schedule"]]} />
      <table className="mtable">
        <thead><tr><th>Patient</th><th className="hide-sm">Minutes</th><th>Codes</th><th>Status</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.p}>
              <td><span className="who">{r.p}</span><span className="sm">{r.prog}</span></td>
              <td className="hide-sm" style={{ width: "32%" }}>
                {r.max ? (
                  <>
                    <div className="mbar"><i style={{ width: `${(r.min / r.max) * 100}%` }} />{r.marks.map((m) => <em key={m} style={{ left: `${(m / r.max) * 100}%` }} />)}</div>
                    <span className="sm mono">{r.min} min</span>
                  </>
                ) : <span className="sm">Contact Nov 12 · med rec Nov 12 · visit due</span>}
              </td>
              <td className="mono">{r.code}</td>
              <td><span className={`status ${r.st[1]}`} style={{ fontSize: 11.5 }}>{r.st[0]}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </MockFrame>
  );
}

/* ---------------- Patient portal (phone) ---------------- */
export function PortalMock() {
  const pts = [138, 141, 136, 139, 142, 137, 134, 135, 131, 133, 129, 130, 127, 128];
  const w = 250, h = 90;
  const y = (v: number) => h - ((v - 115) / 35) * h;
  const x = (i: number) => (i * w) / (pts.length - 1);
  return (
    <div className="mphone" aria-hidden="true">
      <div className="mphone-in">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h5 style={{ font: "600 19px var(--font-heading)", margin: 0 }}>My care</h5>
          <span className="tag tag-accent">Maria</span>
        </div>
        <div className="m911"><Phone size={14} strokeWidth={1.5} />Emergency? Call 911</div>
        <div>
          <span className="lab" style={{ font: "600 10px var(--font-body)", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--color-text-muted)" }}>Blood pressure · 30 days</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, margin: "4px 0 6px" }}>
            <b style={{ font: "600 24px var(--font-heading)" }}>128/82</b>
            <span className="status s-success" style={{ fontSize: 12 }}>Normal</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h + 14}`} width="100%">
            <rect x="0" y={y(130)} width={w} height={h - y(130)} fill="var(--color-success-bg)" />
            <line x1="0" x2={w} y1={y(130)} y2={y(130)} stroke="var(--color-success)" strokeDasharray="3 3" />
            <text x={w} y={y(130) - 4} textAnchor="end" fontSize="9" fill="var(--color-success)" fontFamily="Barlow">Goal: below 130</text>
            <polyline points={pts.map((v, i) => `${x(i)},${y(v)}`).join(" ")} fill="none" stroke="var(--color-accent-700)" strokeWidth="2" />
            {pts.map((v, i) => <rect key={i} x={x(i) - 2.5} y={y(v) - 2.5} width="5" height="5" fill="var(--color-accent-700)" />)}
          </svg>
        </div>
        <div style={{ borderTop: "1px solid var(--color-hairline)", paddingTop: 8, display: "grid", gap: 4, fontSize: 12 }}>
          <b style={{ font: "600 14px var(--font-heading)" }}>Northside RPM team</b>
          <span>Dr. Priya Chen · Noah Reyes, RN (care manager)</span>
        </div>
        <div style={{ background: "var(--color-accent-100)", padding: 8, fontSize: 12, display: "grid", gap: 2 }}>
          <span style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: 600 }}><MessageSquare size={13} strokeWidth={1.5} />Noah Reyes, RN</span>
          <span>Your readings are coming down. Keep taking them each morning before coffee.</span>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11.5, color: "var(--color-text-muted)" }}>
          <ShieldCheck size={13} strokeWidth={1.5} />Caregiver Ana Alvarez · consent on file
        </div>
        <span className="mbtn p" style={{ justifyContent: "center" }}><Plus size={13} strokeWidth={1.5} />Add a reading</span>
      </div>
    </div>
  );
}

/* ---------------- Referrals ---------------- */
export function ReferralMock() {
  const steps = [
    { t: "Screened: AHC-HRSN", d: "Food insecurity and transportation positive", w: "Nov 2", on: true },
    { t: "Referred to Eastside Community Food Bank", d: "Sent by Noah Reyes, RN · secure link", w: "Nov 2", on: true },
    { t: "Accepted by the food bank", d: "“Enrolled in weekly pantry delivery.”", w: "Nov 3", on: true },
    { t: "Update from the food bank", d: "First delivery made Nov 9", w: "Nov 9", on: true },
    { t: "Closed by the food bank", d: "Need met · close-the-loop task completed", w: "Nov 10", on: true },
  ];
  return (
    <MockFrame url="/referrals/118" on="ref">
      <div className="mock-h">
        <div><h4>Referral · social need</h4><span className="sub">Lin Wei · food insecurity (SDOHCC) · ServiceRequest/referral-118</span></div>
        <span className="status s-success">Completed</span>
      </div>
      <div className="mock-split">
        <div className="mpanel">
          <span className="lab">Timeline</span>
          <ul className="mtimeline">
            {steps.map((s) => (
              <li key={s.t}><span className={`dot${s.on ? " on" : ""}`} /><span><b style={{ display: "block", fontWeight: 600 }}>{s.t}</b><span className="sm muted" style={{ fontSize: 11.5 }}>{s.d}</span></span><span className="when">{s.w}</span></li>
            ))}
          </ul>
        </div>
        <div className="mpanel">
          <span className="lab">The food bank's view</span>
          <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12 }}><Link2 size={14} strokeWidth={1.5} />Expiring link, no account needed</div>
          <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>They see only what the referral shares: the need, a contact and the note.</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span className="mbtn p">Accept</span><span className="mbtn">Decline</span><span className="mbtn">Send update</span><span className="mbtn">Close</span>
          </div>
          <span className="lab" style={{ marginTop: 4 }}>Directory</span>
          <div style={{ fontSize: 12 }}>14 community organizations · 9 clinics and specialists</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12 }}><Play size={12} strokeWidth={1.5} />Notifies the sender at every answer</div>
        </div>
      </div>
    </MockFrame>
  );
}
