import {
  Activity, ArrowRight, BarChart3, Bell, BookOpenCheck, ClipboardList, FileSignature, FileUp, Fingerprint,
  HeartHandshake, IdCard, KeyRound, ListChecks, Pill, Plus, Receipt, ScrollText, Send, ShieldCheck,
  Smartphone, Stethoscope, Users, Workflow, Network, Brain, CalendarClock, Scale, Droplet, Wind, HeartPulse, Gauge,
} from "lucide-react";
import { Nav } from "@/components/Nav";
import { BrandLogo, BrandMark } from "@/components/BrandLogo";
import { Bp } from "@/components/Bp";
import { Reveal } from "@/components/Reveal";
import { HeroSchematic } from "@/components/HeroSchematic";
import { ProductTour } from "@/components/ProductTour";
import { ProgramLibrary } from "@/components/ProgramLibrary";
import { TierBand } from "@/components/TierBand";
import { Pricing } from "@/components/Pricing";
import { TitleBlock } from "@/components/TitleBlock";
import { addons, faqs, programs } from "@/lib/content";
import { demoHref, site } from "@/site.config";

const ic = { size: 22, strokeWidth: 1.5 } as const;

const standards: [string, string][] = [
  ["FHIR", "R5 · R4 4.0.1"], ["ICD-10-CM", "CMS releases"], ["RxNorm", "NLM monthly"], ["LOINC", "vitals & screens"],
  ["UCUM", "units"], ["CPT · HCPCS", "CY 2026 rules"], ["PHQ-9", "44261-6"], ["GAD-7", "70274-6"],
  ["AHC-HRSN", "96777-8"], ["Gravity", "SDOHCC"], ["WHO ICOPE", "intrinsic capacity"], ["NPPES", "NPI checks"],
];

const primitives = [
  { n: "1", t: "Eligibility", d: "Who qualifies: ICD-10-CM code prefixes, chronic conditions, age, sex.", eg: "Two or more chronic conditions expected to last 12 months" },
  { n: "2", t: "Consent", d: "Whether it's needed and which form. Billing waits until it's on file.", eg: "Verbal or written, recorded at enrollment" },
  { n: "3", t: "Plan", d: "Starter tasks, checklists, recurring reviews and forms, each routed to a queue.", eg: "Comprehensive care plan, with a copy for the patient" },
  { n: "4", t: "Timed activity", d: "Minutes from the timer, each tagged to a patient, program and contact.", eg: "20 minutes of clinical staff time a month" },
  { n: "5", t: "Billing rule", d: "Time ladders, sessions, milestones or flat fees, with exclusions.", eg: "99490, then 99439 for each further 20 minutes; not with PCM" },
];

const features = [
  { I: Stethoscope, t: "Patient record & health history", d: "Allergies, procedures, immunizations, encounters and observations on one timeline.", ph: "P0" },
  { I: ScrollText, t: "Coded problem list", d: "Versioned ICD-10-CM that follows CMS releases, flags retired codes and suggests replacements.", ph: "P0" },
  { I: Pill, t: "Medications & reconciliation", d: "RxNorm medication list. Reconciliation also completes the TCM milestone.", ph: "P0" },
  { I: FileSignature, t: "Forms & dynamic documents", d: "A block builder with scoring, signatures and code pickers. Print, PDF or email the record.", ph: "P0" },
  { I: FileUp, t: "Uploaded files", d: "Lab reports and images on the patient, filed on the health history.", ph: "P0" },
  { I: ClipboardList, t: "Care plans & goals", d: "Template layers, measurable goals, tracked edits, frozen published versions.", ph: "P1" },
  { I: ListChecks, t: "Tasks, worklists & timer", d: "Queues by person and role, checklists, recurrence, one server-side timer.", ph: "P1" },
  { I: Workflow, t: "Program catalogue", d: "23 library programs, variants, custom billing specs and a simulator.", ph: "P2" },
  { I: CalendarClock, t: "Transitional care", d: "Discharge episodes with business-day milestones: contact, med rec, visit.", ph: "P3" },
  { I: Activity, t: "Remote monitoring", d: "Device catalogue, readings API, layered thresholds and the alert queue.", ph: "P4" },
  { I: Brain, t: "Screening & BH registry", d: "PHQ-9, PHQ-2, GAD-7, LACE and ICOPE, scored, with psychiatric reviews.", ph: "P5" },
  { I: Send, t: "Referrals & social needs", d: "AHC-HRSN screening and closed-loop referrals with no account needed.", ph: "P6" },
  { I: Smartphone, t: "Patient & caregiver portal", d: "Published plans, charts with goals, messages, consented caregivers.", ph: "P7" },
  { I: Network, t: "FHIR R5 / R4 API", d: "One base per organization, standard search, ETags, Task writes.", ph: "P8" },
  { I: HeartHandshake, t: "Care teams", d: "Head provider, member titles, program focus, patients on several teams.", ph: "Core" },
  { I: IdCard, t: "Provider credentials", d: "NPI checked against NPPES, licenses verified inside the organization.", ph: "Core" },
  { I: Receipt, t: "Patient billing", d: "Fee schedule by date and program, invoices, payments, PDF receipts.", ph: "Core" },
  { I: BarChart3, t: "Reports", d: "Per program, churn, documents, members, care plans and billing.", ph: "Core" },
  { I: Bell, t: "Notifications", d: "Live bell, inbox, sign-in summary, per-type email choices.", ph: "Core" },
  { I: Users, t: "Members & roles", d: "Several organizations per person, a role in each, read or write per feature.", ph: "Core" },
];

const fhirGroups = [
  { t: "People & organizations", r: ["Organization", "Practitioner", "PractitionerRole", "CareTeam", "AuditEvent"] },
  { t: "Clinical record", r: ["Patient", "Condition", "AllergyIntolerance", "Procedure", "Immunization", "MedicationStatement", "Encounter", "Observation"] },
  { t: "Care workflow", r: ["CarePlan", "Goal", "Task", "EpisodeOfCare", "Consent", "ServiceRequest"] },
  { t: "Forms, devices & billing", r: ["Questionnaire", "QuestionnaireResponse", "DocumentReference", "Device", "ChargeItem"] },
];

// Default role permissions as shipped (W = read & write, R = read, – = none).
const matrix: [string, string[]][] = [
  ["Patients", ["W", "W", "W", "R"]],
  ["Care plans", ["W", "W", "W", "R"]],
  ["Tasks & time", ["W", "W", "W", "W"]],
  ["Remote monitoring", ["W", "W", "W", "R"]],
  ["Billing", ["W", "R", "–", "–"]],
  ["Program catalogue", ["W", "R", "–", "–"]],
  ["Members & roles", ["W", "–", "–", "–"]],
];

function Cell({ v }: { v: string }) {
  const cls = v === "W" ? "cell-w" : v === "R" ? "cell-r" : "cell-n";
  const label = v === "W" ? "Read and write" : v === "R" ? "Read" : "No access";
  return <span className={cls} title={label}><span aria-hidden="true">{v}</span><span className="sr-only">{label}</span></span>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        {/* ---------------- HERO ---------------- */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy hero-load">
              <span className="eyebrow">Care coordination platform · CCM · RPM · TCM · BHI</span>
              <h1 className="display">Coordinated care, <em>documented to the minute.</em></h1>
              <p className="lede">
                AsclepXCare runs chronic care, remote monitoring, transitions and behavioral health on one record.
                Readings raise alerts, alerts become tasks, and logged time becomes billing codes. Every step is also
                a FHIR resource.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={demoHref}>Book a demo <ArrowRight className="go" size={18} strokeWidth={1.5} /></a>
                <a className="btn" href="#product">See the product</a>
              </div>
              <div className="hero-facts">
                <div><b>{programs.length}</b><span>Medicare programs<br />in the library</span></div>
                <div><b>R5 · R4</b><span>FHIR API on<br />every organization</span></div>
                <div><b>Unlimited</b><span>users on<br />every plan</span></div>
              </div>
            </div>
            <HeroSchematic />
          </div>
        </section>

        {/* ---------------- STANDARDS STRIP ---------------- */}
        <div className="strip" aria-label="Standards and code sets built in">
          <div className="strip-track">
            {[0, 1].map((copy) => (
              <div key={copy} style={{ display: "flex" }} aria-hidden={copy === 1 ? "true" : undefined}>
                {standards.map(([b, s]) => (
                  <span key={b} className="strip-item"><b>{b}</b><span>{s}</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- HOW PROGRAMS WORK ---------------- */}
        <section className="sec" id="how">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">How a program is built</span>
                <h2 className="h2">Every program is the <em>same five parts.</em></h2>
              </div>
              <p className="lede">
                Chronic care management, a payer&apos;s health-coaching contract or a grant-funded navigation program:
                each is configuration on one engine. Adding a program doesn&apos;t need a developer. Here is CCM, part by part.
              </p>
            </Reveal>
            <Reveal className="prim">
              <span className="prim-rail" aria-hidden="true" />
              {primitives.map((p) => (
                <div key={p.t} className="prim-item">
                  <span className="prim-n">Part {p.n}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  <div className="prim-eg"><b>In CCM</b>{p.eg}</div>
                </div>
              ))}
            </Reveal>
            <div className="prim-foot">
              <Reveal className="stack" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <h3 className="h3">Variants and custom programs</h3>
                <p className="muted">
                  Make a <b>variant</b> of a library program, such as a diabetes track of CCM with its own queue, forms and
                  monthly glucose-log review. It keeps CCM&apos;s billing and exclusions. Or make a <b>custom program</b>{" "}
                  with your own codes for a payer contract, or tracked-only minutes against a grant target. The simulator turns
                  sample minutes into the codes a month would produce.
                </p>
                <TitleBlock rows={[["Phase", "P2 program engine"], ["FHIR", "EpisodeOfCare · Consent · ChargeItem"], ["Rules", "CY 2026 · versioned by year"]]} />
              </Reveal>
              <Reveal delay={120}>
                <div className="code-cap"><span>Billing spec · custom program</span><span>Health coaching</span></div>
                <pre className="code"><code>{`{
  `}<span className="k">&quot;period&quot;</span>{`: `}<span className="s">&quot;month&quot;</span>{`,
  `}<span className="k">&quot;interactive&quot;</span>{`: `}<span className="n">true</span>{`,
  `}<span className="k">&quot;time_rule&quot;</span>{`: `}<span className="s">&quot;full&quot;</span>{`,
  `}<span className="k">&quot;system&quot;</span>{`: `}<span className="s">&quot;local&quot;</span>{`,
  `}<span className="k">&quot;first&quot;</span>{`:  { `}<span className="k">&quot;code&quot;</span>{`: `}<span className="s">&quot;HC100&quot;</span>{`, `}<span className="k">&quot;minutes&quot;</span>{`: `}<span className="n">30</span>{` },
  `}<span className="k">&quot;add_on&quot;</span>{`: { `}<span className="k">&quot;code&quot;</span>{`: `}<span className="s">&quot;HC101&quot;</span>{`, `}<span className="k">&quot;minutes&quot;</span>{`: `}<span className="n">30</span>{`, `}<span className="k">&quot;max&quot;</span>{`: `}<span className="n">2</span>{` },
  `}<span className="k">&quot;notes&quot;</span>{`: [`}<span className="s">&quot;Payer contract, effective Jan 1&quot;</span>{`]
}`}</code></pre>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- PRODUCT TOUR ---------------- */}
        <section className="sec sec-white" id="product">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">The product</span>
                <h2 className="h2">Six screens your team <em>will live in.</em></h2>
              </div>
              <p className="lede">
                Nurses work from the worklist, care managers from care plans and alerts, billing from the worksheet.
                Patients and outside organizations get their own narrow views.
              </p>
            </Reveal>
            <Reveal><ProductTour /></Reveal>
          </div>
        </section>

        {/* ---------------- PROGRAM LIBRARY ---------------- */}
        <section className="sec" id="programs">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Program library</span>
                <h2 className="h2">{programs.length} Medicare programs, <em>ready to offer.</em></h2>
              </div>
              <p className="lede">
                Each comes with its CMS requirements, starter tasks, consent rule and CY 2026 billing rule. Nine are in
                every catalogue from day one; an administrator adds the rest. Corrections to a library program reach every
                organization that didn&apos;t change it.
              </p>
            </Reveal>
            <Reveal><ProgramLibrary /></Reveal>
            <div className="lib-note">
              <Reveal><p className="muted" style={{ fontSize: 15 }}>
                <b style={{ color: "var(--color-text)" }}>Exclusions are checked for you.</b> CCM and PCM by the same practitioner,
                BHI and CoCM, APCM with CCM, PCM or TCM, the APCM behavioral health add-on with BHI or CoCM, and two programs of
                the same family in one month. Variants inherit their base program&apos;s rules.
              </p></Reveal>
              <Reveal delay={100}><p className="muted" style={{ fontSize: 15 }}>
                <b style={{ color: "var(--color-text)" }}>Sessions and episodes count correctly.</b> Advance care planning, counseling and
                education count each day&apos;s interactive time as one session. TCM counts a 30-day episode and suggests its code only
                in the month of the visit.
              </p></Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- REMOTE MONITORING (dark) ---------------- */}
        <section className="sec sec-dark blueprint" id="monitoring">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Remote monitoring</span>
                <h2 className="h2">Thresholds your clinicians set. <em>Deadlines the platform keeps.</em></h2>
              </div>
              <p className="lede">
                Every vital has five tiers: critical low, caution low, normal, caution high, critical high. Each patient&apos;s
                tiers are layered from the published protocol, your organization&apos;s values and the provider&apos;s order.
              </p>
            </Reveal>
            <div className="mon">
              <Reveal><TierBand /></Reveal>
              <Reveal delay={120}>
                <h3 className="h3" style={{ marginBottom: 16 }}>When an alert fires</h3>
                <div className="alert-rows">
                  <div className="alert-row"><span className="sev">Critical</span><span className="by">Critical tier, weight change, SpO₂ drop or reported symptoms. Stat task, notifications.</span><span className="due">1 hour</span></div>
                  <div className="alert-row"><span className="sev">Caution</span><span className="by">Caution tier or weight change. Urgent outreach task.</span><span className="due">4 business h</span></div>
                  <div className="alert-row"><span className="sev">Pattern</span><span className="by">Blood pressure or glucose trend, such as 3 of the last 10 above 130/80.</span><span className="due">1 business day</span></div>
                </div>
                <p className="muted" style={{ marginTop: 20, fontSize: 15 }}>
                  Business hours are yours. A clock started after hours starts at the next opening: Friday 16:00 plus 4 hours
                  is Monday 11:00. One alert stays open per patient and rule, so repeats add up instead of piling up.
                </p>
                <div style={{ marginTop: 24 }}>
                  <TitleBlock rows={[["Phase", "P4 remote monitoring"], ["FHIR", "Observation · Device · Task"], ["Profiles", "COPD SpO₂ · rate control"]]} />
                </div>
              </Reveal>
            </div>

            <Reveal className="vitals">
              {[
                { I: Gauge, t: "Blood pressure", c: "85354-9 · mm[Hg]" },
                { I: HeartPulse, t: "Heart rate", c: "8867-4 · /min" },
                { I: Wind, t: "SpO₂", c: "59408-5 · %" },
                { I: Scale, t: "Weight", c: "29463-7 · kg" },
                { I: Droplet, t: "Glucose", c: "41653-7 · mg/dL" },
              ].map(({ I, t, c }) => (
                <div key={t} className="vital"><I className="ic" {...ic} /><b>{t}</b><span>{c}</span></div>
              ))}
            </Reveal>

            <div className="mon-api">
              <Reveal style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <h3 className="h3">A device data API vendors can use on day one</h3>
                <p className="muted">
                  Device vendors and aggregators send JSON or FHIR Observations with an organization key; only its SHA-256 is
                  stored. Readings match patients by device serial number, units are converted (lb to kg, mmol/L to mg/dL), and
                  re-sending a reading does nothing. Responses never carry patient details.
                </p>
                <p className="muted">Device days are counted for every patient, ready for the device-supply codes.</p>
              </Reveal>
              <Reveal delay={120}>
                <div className="code-cap"><span>POST /api/monitoring/v1/readings</span><span>600 requests / min / key</span></div>
                <pre className="code"><code><span className="c"># one cuff reading with pulse becomes two readings: bp + hr</span>{`
curl -X POST https://your-host/api/monitoring/v1/readings \\
  -H `}<span className="s">&quot;Authorization: Bearer axc_rpm_…&quot;</span>{` \\
  -d '{ `}<span className="k">&quot;readings&quot;</span>{`: [{
        `}<span className="k">&quot;id&quot;</span>{`: `}<span className="s">&quot;r-778812&quot;</span>{`, `}<span className="k">&quot;device_serial&quot;</span>{`: `}<span className="s">&quot;BP-1001&quot;</span>{`,
        `}<span className="k">&quot;type&quot;</span>{`: `}<span className="s">&quot;bp&quot;</span>{`, `}<span className="k">&quot;systolic&quot;</span>{`: `}<span className="n">142</span>{`, `}<span className="k">&quot;diastolic&quot;</span>{`: `}<span className="n">91</span>{`, `}<span className="k">&quot;pulse&quot;</span>{`: `}<span className="n">72</span>{`,
        `}<span className="k">&quot;measured_at&quot;</span>{`: `}<span className="s">&quot;2026-11-12T08:12:00Z&quot;</span>{` }] }'

`}<span className="c"># → accepted: 2 · classification: caution · alerts: 1</span></code></pre>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- FHIR ---------------- */}
        <section className="sec" id="fhir">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Interoperability</span>
                <h2 className="h2">FHIR isn&apos;t an export. <em>It&apos;s the data model.</em></h2>
              </div>
              <p className="lede">
                The same controllers and permission checks that serve the app answer at standard FHIR paths. R5 by default,
                R4 for systems that ask for it, with one base per organization.
              </p>
            </Reveal>
            <div className="fhir">
              <div>
                <div className="fhir-groups">
                  {fhirGroups.map((g, i) => (
                    <Reveal key={g.t} delay={i * 80}>
                      <Bp className="fhir-group">
                        <h3>{g.t}</h3>
                        <div className="chips">{g.r.map((r) => <span key={r} className="chip">{r}</span>)}</div>
                      </Bp>
                    </Reveal>
                  ))}
                </div>
                <Reveal className="codesets">
                  {[
                    ["ICD-10-CM", "Versioned code set that follows CMS releases"],
                    ["RxNorm", "Follows NLM's monthly releases"],
                    ["LOINC + UCUM", "Vitals, goals and screening scores"],
                    ["CPT · HCPCS", "Billing rules versioned by service year"],
                    ["Gravity SDOHCC", "Social-needs categories on referrals"],
                    ["HL7 Extensions", "Every extension from the official pack"],
                  ].map(([b, s]) => <div key={b} className="codeset"><b>{b}</b><span>{s}</span></div>)}
                </Reveal>
              </div>
              <div className="fhir-side">
                <Reveal>
                  <div className="code-cap"><span>Ask for R4</span><span>Same data, older systems</span></div>
                  <pre className="code"><code>{`GET /api/orgs/northside/fhir/Patient/41/CarePlan
Accept: application/fhir+json; `}<span className="k">fhirVersion=4.0</span>{`

`}<span className="c"># R5 → R4: custodian → author,</span>{`
`}<span className="c"># contained Task → activity.detail</span></code></pre>
                </Reveal>
                <Reveal delay={100}>
                  <Bp className="proof">
                    <b>0</b>
                    <span><strong>errors in the HL7 FHIR Validator</strong><br /><span className="muted">On the full demo dataset, in R5 and in R4.</span></span>
                  </Bp>
                </Reveal>
                <Reveal delay={160}>
                  <p className="muted" style={{ fontSize: 15 }}>
                    Read and search for every resource, standard search parameters and <span className="mono">_include</span>,
                    ETag reads, and versioned create and update for Task with <span className="mono">If-Match</span>. A
                    CapabilityStatement at <span className="mono">/metadata</span> mirrors the routes.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- FEATURE INDEX ---------------- */}
        <section className="sec sec-white" id="features">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">What ships today</span>
                <h2 className="h2">The whole platform, <em>on one sheet.</em></h2>
              </div>
              <p className="lede">
                Built in roadmap order, from clinical basics (P0) to the FHIR API (P8). Every module below is in
                the product now.
              </p>
            </Reveal>
            <div className="fx">
              {features.map((f, i) => (
                <Reveal key={f.t} className="fx-item" delay={(i % 4) * 60}>
                  <div className="fx-top"><f.I {...ic} /><span className={`tag${f.ph === "Core" ? "" : " tag-accent"}`}>{f.ph}</span></div>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </Reveal>
              ))}
            </div>
            <div className="fx-legend">
              <span><span className="tag tag-accent">P0–P8</span> roadmap phase it shipped in</span>
              <span><span className="tag">Core</span> shared by every module</span>
            </div>
          </div>
        </section>

        {/* ---------------- REAL SCREENS ---------------- */}
        <section className="sec-tight" style={{ paddingTop: 120 }} id="screens">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">From the product</span>
                <h2 className="h2">Built for long shifts, <em>not demos.</em></h2>
              </div>
              <p className="lede">
                Large type, 44-pixel targets, statuses that never rely on color alone, and every patient action written to
                the activity log. These screens are from the demo organization.
              </p>
            </Reveal>
            <div className="shots">
              <Reveal as="figure" className="shot" style={{ margin: 0 }}>
                <Bp className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/screens/patient-documents.png" alt="A patient's Forms and documents tab: a scored enrollment assessment and a PCP letter, each with view, download, print and send actions, and a history of who sent what to whom." loading="lazy" width={1160} height={660} />
                </Bp>
                <figcaption><b>FIG. 1</b>A patient&apos;s forms and documents: a scored enrollment assessment and a letter to the PCP, with the record of every send.</figcaption>
              </Reveal>
              <Reveal as="figure" className="shot shot-offset" delay={120} style={{ margin: 0 }}>
                <Bp className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/screens/form-builder.png" alt="The form builder: a palette of layout, content and question blocks, the enrollment assessment being edited, and template settings for signatures and scoring." loading="lazy" width={1160} height={870} />
                </Bp>
                <figcaption><b>FIG. 2</b>The form builder: layout, question and custom blocks such as BMI and diagnosis codes, with signatures and scoring.</figcaption>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- SECURITY ---------------- */}
        <section className="sec" id="security">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Security & tenancy</span>
                <h2 className="h2">Access is decided <em>per organization, per feature.</em></h2>
              </div>
              <p className="lede">
                A person can belong to several organizations with a different role in each. Every feature has read and write
                permissions, and every tenant route checks membership before it checks permission.
              </p>
            </Reveal>
            <div className="sec-grid">
              <Reveal>
                <div style={{ overflowX: "auto" }}>
                  <table className="matrix">
                    <caption className="sr-only">Default role permissions</caption>
                    <thead><tr><th scope="col">Feature</th><th scope="col">Admin</th><th scope="col">Provider</th><th scope="col">Nurse</th><th scope="col">Staff</th></tr></thead>
                    <tbody>
                      {matrix.map(([f, cells]) => (
                        <tr key={f}><td>{f}</td>{cells.map((c, i) => <td key={i}><Cell v={c} /></td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="muted" style={{ fontSize: 14, marginTop: 12 }}>
                  Default roles shown. <Cell v="W" /> read and write · <Cell v="R" /> read · <Cell v="–" /> none. Administrators can
                  grant extra permissions to one member without making a new role.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <ul className="guard">
                  <li><Fingerprint size={22} strokeWidth={1.5} /><div><b>Two-factor sign-in</b><span>Authenticator apps with recovery codes, and each person&apos;s recent sign-ins.</span></div></li>
                  <li><BookOpenCheck size={22} strokeWidth={1.5} /><div><b>Activity log</b><span>Who viewed a patient, sent a document or changed a threshold, with old and new values.</span></div></li>
                  <li><ShieldCheck size={22} strokeWidth={1.5} /><div><b>Tenant isolation</b><span>Another organization&apos;s records answer &ldquo;not found&rdquo;, not &ldquo;forbidden&rdquo;.</span></div></li>
                  <li><KeyRound size={22} strokeWidth={1.5} /><div><b>Hashed keys and expiring links</b><span>Device API keys are stored as SHA-256; referral links for outside organizations expire.</span></div></li>
                  <li><Users size={22} strokeWidth={1.5} /><div><b>Consent before proxies</b><span>A caregiver sees nothing until consent is recorded, and then only what they were given.</span></div></li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- PRICING ---------------- */}
        <section className="sec sec-white" id="pricing">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Pricing</span>
                <h2 className="h2">A monthly minimum and a flat fee <em>per active patient.</em></h2>
              </div>
              <p className="lede">
                Unlimited users on every plan. A patient in several programs counts once. Never a percentage of what you collect.
              </p>
            </Reveal>
            <Reveal><Pricing /></Reveal>
            <Reveal className="addons">
              {addons.map((a) => <div key={a.title} className="addon"><b>{a.title}</b><span>{a.text}</span></div>)}
            </Reveal>
            <Reveal>
              <Bp dark className="partner blueprint">
                <span className="big">90 days<small>free for design partners</small></span>
                <div>
                  <h3>Become a design partner</h3>
                  <p>Run a 90-day pilot on your real workflows, then take 30% off your first year.</p>
                </div>
                <a className="btn btn-light" href={`${demoHref}${encodeURIComponent(" (design partner)")}`}>Apply <ArrowRight className="go" size={18} strokeWidth={1.5} /></a>
              </Bp>
            </Reveal>
          </div>
        </section>

        {/* ---------------- GETTING STARTED ---------------- */}
        <section className="sec" id="start">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="left">
                <span className="eyebrow">Getting started</span>
                <h2 className="h2">From demo to <em>first locked month.</em></h2>
              </div>
              <p className="lede">Most of set-up is choosing, not building: which programs you offer, who works which queue, what each code costs.</p>
            </Reveal>
            <Reveal className="path">
              <div className="path-step"><span className="when">Week 1</span><h3>See it with demo data</h3><p>A walkthrough of the demo clinic: RPM alerts, a TCM episode, a locked month.</p></div>
              <div className="path-step"><span className="when">Weeks 2–3</span><h3>Set up your organization</h3><p>Roles and queues, the programs you offer, care-plan templates, the fee schedule.</p></div>
              <div className="path-step"><span className="when">Weeks 3–4</span><h3>Enroll your first patients</h3><p>Consent, starter tasks and care plans. Hand out devices if you run RPM.</p></div>
              <div className="path-step"><span className="when">Month end</span><h3>Lock your first month</h3><p>Review the worksheet, lock it, and send the codes to your billing system.</p></div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section className="sec sec-white" id="faq">
          <div className="wrap faq">
            <Reveal className="left" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <span className="eyebrow">Questions</span>
              <h2 className="h2">Asked by <em>practice managers.</em></h2>
              <p className="muted">Something else? <a href={demoHref}>Email us</a> and we&apos;ll get back to you.</p>
            </Reveal>
            <Reveal className="faq-list">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<Plus size={22} strokeWidth={1.5} aria-hidden="true" /></summary>
                  <p className="a">{f.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section className="cta blueprint">
          <BrandMark className="cta-mark" size={420} />
          <div className="wrap cta-in">
            <Reveal>
              <h2>See your next month <em>add up.</em></h2>
            </Reveal>
            <Reveal className="cta-actions" delay={120}>
              <p>Thirty minutes with the demo clinic: an RPM alert to a locked month, and your questions about your programs.</p>
              <a className="btn btn-light" href={demoHref}>Book a demo <ArrowRight className="go" size={18} strokeWidth={1.5} /></a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <BrandLogo inverse />
              <p style={{ maxWidth: "36ch" }}>Care coordination for chronic care, remote monitoring, transitions and behavioral health.</p>
            </div>
            <div>
              <h4>Product</h4>
              <ul>
                <li><a href="#product">Product tour</a></li>
                <li><a href="#programs">Program library</a></li>
                <li><a href="#monitoring">Remote monitoring</a></li>
                <li><a href="#fhir">FHIR API</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#security">Security</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href={demoHref}>Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Get started</h4>
              <ul>
                <li><a href={demoHref}>Book a demo</a></li>
                <li><a href={`${demoHref}${encodeURIComponent(" (design partner)")}`}>Design partner pilot</a></li>
                {site.appUrl && <li><a href={site.appUrl}>Sign in</a></li>}
              </ul>
            </div>
          </div>
          <div className="foot-base">
            <span>© {new Date().getFullYear()} AsclepXCare</span>
            <span>CPT® is a registered trademark of the American Medical Association. Screens show synthetic demo data.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
