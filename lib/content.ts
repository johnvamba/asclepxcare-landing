// All site copy that is data-shaped lives here, so prices, programs and
// features can be edited without touching layout code.

export type ProgramCategory =
  | "Care management"
  | "Transitions of care"
  | "Remote monitoring"
  | "Behavioral health"
  | "Navigation & community health"
  | "Advance care planning & oversight"
  | "Preventive counseling & education";

export type LibraryProgram = {
  name: string;
  key: string;
  category: ProgramCategory;
  codes: string[];
  counted: string;
  isDefault?: boolean;
};

// The program library as shipped (CY 2026 rules). Source: docs/programs.md.
export const programs: LibraryProgram[] = [
  { name: "Chronic Care Management", key: "ccm", category: "Care management", codes: ["99490", "99439", "99487", "99489", "99491", "99437"], counted: "Month", isDefault: true },
  { name: "Principal Care Management", key: "pcm", category: "Care management", codes: ["99426", "99427", "99424", "99425"], counted: "Month", isDefault: true },
  { name: "Advanced Primary Care Management", key: "apcm", category: "Care management", codes: ["G0556–G0558", "G0568", "G0569", "G0570"], counted: "Month, flat", isDefault: true },
  { name: "Transitional Care Management", key: "tcm", category: "Transitions of care", codes: ["99495", "99496"], counted: "30-day episode, milestones" },
  { name: "Remote Physiologic Monitoring", key: "rpm", category: "Remote monitoring", codes: ["99470", "99457", "99458"], counted: "Month, interactive", isDefault: true },
  { name: "Remote Therapeutic Monitoring", key: "rtm", category: "Remote monitoring", codes: ["98979", "98980", "98981"], counted: "Month, interactive", isDefault: true },
  { name: "Behavioral Health Integration", key: "bhi", category: "Behavioral health", codes: ["99484"], counted: "Month", isDefault: true },
  { name: "BHI by a CP or CSW", key: "bhi_cp", category: "Behavioral health", codes: ["G0323"], counted: "Month" },
  { name: "Collaborative Care Model", key: "cocm", category: "Behavioral health", codes: ["99492", "99493", "99494"], counted: "Month", isDefault: true },
  { name: "Digital mental health treatment", key: "dmht", category: "Behavioral health", codes: ["G0553", "G0554"], counted: "Month" },
  { name: "Community Health Integration", key: "chi", category: "Navigation & community health", codes: ["G0019", "G0022"], counted: "Month", isDefault: true },
  { name: "Principal Illness Navigation", key: "pin", category: "Navigation & community health", codes: ["G0023", "G0024"], counted: "Month", isDefault: true },
  { name: "PIN peer support", key: "pin_ps", category: "Navigation & community health", codes: ["G0140", "G0146"], counted: "Month" },
  { name: "Advance care planning", key: "acp", category: "Advance care planning & oversight", codes: ["99497", "99498"], counted: "Session" },
  { name: "Care plan oversight: home health", key: "cpo_hh", category: "Advance care planning & oversight", codes: ["G0181"], counted: "Month" },
  { name: "Care plan oversight: hospice", key: "cpo_hospice", category: "Advance care planning & oversight", codes: ["G0182"], counted: "Month" },
  { name: "Caregiver training", key: "caregiver_training", category: "Advance care planning & oversight", codes: ["97550", "97551"], counted: "Session" },
  { name: "Tobacco cessation counseling", key: "tobacco", category: "Preventive counseling & education", codes: ["99406", "99407"], counted: "Session" },
  { name: "Intensive behavioral therapy: obesity", key: "ibt_obesity", category: "Preventive counseling & education", codes: ["G0447"], counted: "Session" },
  { name: "Intensive behavioral therapy: CVD", key: "ibt_cvd", category: "Preventive counseling & education", codes: ["G0446"], counted: "Session" },
  { name: "Alcohol misuse counseling", key: "alcohol", category: "Preventive counseling & education", codes: ["G0443"], counted: "Session" },
  { name: "Diabetes self-management training", key: "dsmt", category: "Preventive counseling & education", codes: ["G0108"], counted: "Session" },
  { name: "Medical nutrition therapy", key: "mnt", category: "Preventive counseling & education", codes: ["97802", "97803"], counted: "Session" },
];

export const programCategories: ProgramCategory[] = [
  "Care management",
  "Transitions of care",
  "Remote monitoring",
  "Behavioral health",
  "Navigation & community health",
  "Advance care planning & oversight",
  "Preventive counseling & education",
];

// ---------- pricing (draft of 2026-11-05; see claude/asclepxcare-pricing.md) ----------
export type Plan = {
  id: "starter" | "practice" | "network";
  name: string;
  for: string;
  minimum: number;
  from?: boolean;
  included: number;
  extra: string;
  inherits?: string;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    for: "A single practice starting CCM, PCM or TCM.",
    minimum: 249,
    included: 40,
    extra: "$6",
    features: [
      "Patient record, problem list (ICD-10-CM) and medications (RxNorm)",
      "Care plans and goals from 10 library templates",
      "Worklists, task queues and the time tracker",
      "All 23 library programs with billing rules",
      "Billing worksheet, fee schedule, invoices and receipts",
      "Forms, dynamic documents and e-signatures",
      "Referrals, care teams, reports and notifications",
      "Unlimited users",
    ],
    cta: "Start with Starter",
  },
  {
    id: "practice",
    name: "Practice",
    for: "Practices running remote monitoring and behavioral health.",
    minimum: 749,
    included: 150,
    extra: "$5",
    inherits: "Everything in Starter, plus",
    features: [
      "Remote monitoring: devices, alert thresholds, alert queue",
      "Patient and caregiver portal",
      "Screening and the behavioral health registry",
      "FHIR R5 / R4 API",
      "Program variants and custom programs",
    ],
    cta: "Choose Practice",
  },
  {
    id: "network",
    name: "Network",
    for: "Groups, MSOs and care-management companies.",
    minimum: 2500,
    from: true,
    included: 600,
    extra: "$3.50, then $2 above 2,000",
    inherits: "Everything in Practice, plus",
    features: [
      "Several organizations under one contract",
      "Single sign-on",
      "Service-level agreement",
    ],
    cta: "Talk to us",
  },
];

/** Monthly price for a number of active patients on a plan (before any prepay discount). */
export function planCost(id: Plan["id"], patients: number, rpmPatients = 0): number {
  switch (id) {
    case "starter":
      return 249 + Math.max(0, patients - 40) * 6 + rpmPatients * 3;
    case "practice":
      return 749 + Math.max(0, patients - 150) * 5;
    case "network": {
      const over = Math.max(0, patients - 600);
      const tier1 = Math.min(over, 2000 - 600);
      const tier2 = Math.max(0, patients - 2000);
      return 2500 + tier1 * 3.5 + tier2 * 2;
    }
  }
}

export const addons = [
  { title: "$2", text: "per APCM Level 1 patient, in place of the plan's per-patient rate" },
  { title: "+$3", text: "per remote-monitoring patient on Starter (included in Practice)" },
  { title: "$1,500", text: "one-time Practice onboarding: catalogue, roles, fee schedule, templates" },
  { title: "10% off", text: "when you prepay a year" },
];

// ---------- FAQ ----------
export const faqs = [
  {
    q: "What counts as an active patient?",
    a: "A patient with an open program enrollment and at least one documented activity in the month: a logged minute, a completed task, a device reading or a form. A patient in two programs counts once.",
  },
  {
    q: "Do you charge per user?",
    a: "No. Every plan includes unlimited users, so nurses, care managers, providers, billing staff and front desk all get their own sign-in, and every action is logged under their name.",
  },
  {
    q: "Do you take a percentage of what we collect?",
    a: "Never. You pay a monthly minimum and a flat amount per active patient. Percentage-of-collections pricing for care-management software raises Anti-Kickback concerns, and it makes your costs rise with your success.",
  },
  {
    q: "Does AsclepXCare submit claims?",
    a: "It suggests codes from documented time and milestones, shows what blocks billing (no consent, a conflicting program, too few minutes), and lets a reviewer lock the month. Locked months become FHIR ChargeItems, patient invoices and receipts. Claims go out through your existing billing system or clearinghouse.",
  },
  {
    q: "Can we run programs that aren't in the library?",
    a: "Yes. Make a variant of a library program (for example a diabetes track of CCM with its own tasks and forms) or a custom program with your own codes, a billing spec, or tracked-only time for grant reporting. The simulator shows the codes a month would produce before you go live.",
  },
  {
    q: "Which FHIR versions do you support?",
    a: "R5 by default and R4 (4.0.1) on request with the Accept header. Each organization has its own FHIR base. Records, care plans, tasks, enrollments, consent, readings, devices, referrals and charge items are all available, and the demo dataset validates with 0 errors in the HL7 FHIR Validator.",
  },
  {
    q: "What about RPM device-supply codes?",
    a: "Device days are already counted for every patient. The device-supply codes (99453, 99445, 99454) will be suggested once the CY 2027 Physician Fee Schedule final rule settles the new requirements.",
  },
  {
    q: "We're outside the US. Can we use it?",
    a: "The care-coordination core (records, care plans, tasks, monitoring, portal, referrals) works anywhere. The WHO ICOPE screen is already in the instrument library. Country packs for Australia, Germany, Singapore and the Philippines are on the roadmap.",
  },
];
