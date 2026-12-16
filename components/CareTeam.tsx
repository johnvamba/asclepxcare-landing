"use client";
import type { CSSProperties } from "react";
import { useInView } from "./useInView";
import { asset } from "@/lib/asset";

// The care team as architectural scale figures on one floor line: the team walks in from the
// left, the patient and their caregiver face them from the right, and the dimension line between
// them is the record they share. Illustrations: Humaaans by Pablo Stanley, recoloured.
// Widths are each figure's viewBox width; every figure is 470 units tall, so one CSS height = one scale.
const team = [
  { src: "team-provider", w: 252, role: "Provider", uses: "Care plans · problem list" },
  { src: "team-nurse", w: 345, role: "Nurse", uses: "Worklist · alerts" },
  { src: "team-coordinator", w: 243, role: "Care coordinator", uses: "Referrals · forms" },
  { src: "team-billing", w: 224, role: "Billing", uses: "Worksheet · invoices" },
];
const home = [
  { src: "team-caregiver", w: 321, role: "Caregiver", uses: "Consented access" },
  { src: "team-patient", w: 282, role: "Patient", uses: "Plan · readings · messages" },
];

function Figure({ f, i, from }: { f: (typeof team)[number]; i: number; from: "left" | "right" }) {
  return (
    <figure className={`ct-fig ct-from-${from}`} style={{ "--i": i, "--w": f.w } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`/illustrations/${f.src}.svg`)} alt="" width={f.w} height={470} />
      <figcaption>
        <b>{f.role}</b>
        <span>{f.uses}</span>
      </figcaption>
    </figure>
  );
}

export function CareTeam() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className={`ct${inView ? " is-in" : ""}`} role="list" aria-label="Who works in AsclepXCare">
      <div className="ct-row">
        {team.map((f, i) => <div role="listitem" key={f.src}><Figure f={f} i={i} from="left" /></div>)}
        <div className="ct-dim" aria-hidden="true">
          <span className="ct-dim-line" />
          <span className="ct-dim-label">one shared record</span>
        </div>
        {home.map((f, i) => <div role="listitem" key={f.src}><Figure f={f} i={i} from="right" /></div>)}
      </div>
      <div className="ct-floor" aria-hidden="true" />
    </div>
  );
}
