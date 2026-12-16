"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { Activity, Check, ClipboardList, ListChecks, Receipt, Send, Smartphone } from "lucide-react";
import { TitleBlock } from "./TitleBlock";
import { asset } from "@/lib/asset";
import { AlertsMock, CarePlanMock, PortalMock, ReferralMock, WorklistMock, WorksheetMock } from "./mockups/Mockups";

function PortalScene() {
  return (
    <div className="portal-scene">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/illustrations/patient-home.svg")} alt="A patient at home in a wheelchair, checking their care on a phone" width={710} height={620} />
      <PortalMock />
    </div>
  );
}

const tabs = [
  {
    id: "worklist", label: "Worklist", icon: ListChecks,
    title: "Every task has an owner and a due date.",
    body: "Programs, alerts, referrals and care plans all create tasks in the same worklist, routed to a person or a role's queue. The timer runs on the server, so minutes survive a closed tab.",
    points: [
      "My tasks, my role's queue, requested by me, and all open tasks",
      "Checklists, recurring reviews, comments, history and bulk actions",
      "Due dates in business days, skipping weekends and US federal holidays",
      "One timer per member, tagged to a patient, program and contact type",
    ],
    rows: [["Phase", "P1 tasks · P2 time"], ["FHIR", "Task · ChargeItem"], ["Live", "Websocket updates"]] as [string, string][],
    mock: <WorklistMock />,
  },
  {
    id: "plans", label: "Care plans", icon: ClipboardList,
    title: "Care plans that start from a template, not a blank page.",
    body: "Ten library templates become your organization's versions, adjusted for patient groups (by ICD-10-CM codes, age, sex or program) and then for the patient. Each layer stores only what it changed.",
    points: [
      "Goals with measurable LOINC and UCUM targets",
      "Activities that put tasks on the worklist, plus the patient's own self-care",
      "Every edit to the patient's plan is tracked against the template, with a reason",
      "Publishing freezes a version with a SHA-256 hash; patient copies and PDFs come only from versions",
    ],
    rows: [["Phase", "P1 care plans & goals"], ["FHIR", "CarePlan · Goal"], ["Templates", "10 in the library"]] as [string, string][],
    mock: <CarePlanMock />,
  },
  {
    id: "monitoring", label: "Monitoring", icon: Activity,
    title: "Alerts with a deadline, not a dashboard to watch.",
    body: "Device readings arrive by API or are typed in by staff, are checked against each patient's thresholds, and raise alerts with the contact deadline from your protocol. The alert becomes a task.",
    points: [
      "Critical in 1 hour, caution in 4 business hours, patterns in 1 business day",
      "A repeat reading joins the open alert; a critical one replaces the caution",
      "Late uploads are classified but don't page anyone",
      "Acknowledge and resolve with an outcome; the task closes with it",
    ],
    rows: [["Phase", "P4 remote monitoring"], ["FHIR", "Observation · Device"], ["Vitals", "BP · HR · SpO₂ · weight · glucose"]] as [string, string][],
    mock: <AlertsMock />,
  },
  {
    id: "billing", label: "Billing", icon: Receipt,
    title: "The month adds itself up.",
    body: "The worksheet turns documented time and milestones into suggested codes, and says plainly what blocks the rest: missing consent, too few minutes, or two programs that can't be billed together.",
    points: [
      "Time ladders, per-session programs, TCM milestones and flat monthly fees",
      "Exclusions such as CCM vs PCM by the same practitioner, BHI vs CoCM, APCM vs CCM",
      "A reviewer locks the month; it's billed at the price it was locked at",
      "Fee schedule, patient invoices, payments and PDF receipts",
    ],
    rows: [["Phase", "P2 program engine · P3 TCM"], ["FHIR", "ChargeItem · EpisodeOfCare"], ["Rules", "CY 2026, versioned by year"]] as [string, string][],
    mock: <WorksheetMock />,
  },
  {
    id: "portal", label: "Portal", icon: Smartphone,
    title: "Patients and caregivers see what was published, nothing else.",
    body: "Published care plans, readings as charts with goals drawn in, and messages with the care team, from home.",
    points: [
      "Only published plan versions are visible",
      "Readings taken at home, charted over 30 days",
      "Caregivers see nothing until consent is recorded",
    ],
    rows: [["Phase", "P7 portal"], ["Access", "Scoped per caregiver"], ["Gate", "Proxy needs consent"]] as [string, string][],
    mock: <PortalScene />,
  },
  {
    id: "referrals", label: "Referrals", icon: Send,
    title: "Referrals that come back closed.",
    body: "Screen for social needs, code them, and refer to a food bank, clinic or specialist from your directory. The recipient accepts, sends updates and closes the referral from a secure link, without creating an account.",
    points: [
      "AHC-HRSN social-needs screen, scored on the server",
      "Clinical and social referrals with a timeline of every step",
      "A close-the-loop task on the worklist until the recipient answers",
      "Notifications when the recipient accepts, declines or closes",
    ],
    rows: [["Phase", "P6 referrals & SDOH"], ["FHIR", "ServiceRequest · Task"], ["Shape", "Gravity SDOHCC"]] as [string, string][],
    mock: <ReferralMock />,
  },
];

export function ProductTour() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tabs[active];

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tour-tabs" role="tablist" aria-label="Product areas" onKeyDown={onKey}>
        {tabs.map((tab, i) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${tab.id}`}
              tabIndex={i === active ? 0 : -1}
              className="tour-tab"
              onClick={() => setActive(i)}
            >
              <Icon size={17} strokeWidth={1.5} />
              {tab.label}
            </button>
          );
        })}
      </div>
      <div key={t.id} className="tour-panel" role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`}>
        <div className="tour-copy">
          <h3>{t.title}</h3>
          <p className="muted">{t.body}</p>
          <ul className="tour-list">
            {t.points.map((p) => (
              <li key={p}><Check size={16} strokeWidth={1.5} />{p}</li>
            ))}
          </ul>
          {/*<TitleBlock rows={t.rows} />*/}
        </div>
        <div>{t.mock}</div>
      </div>
    </div>
  );
}
