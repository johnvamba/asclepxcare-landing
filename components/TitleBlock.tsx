import { Fragment } from "react";

// The drawing-sheet label each module carries: roadmap phase and the FHIR resources it maps to.
export function TitleBlock({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="tblock">
      {rows.map(([k, v]) => (
        <Fragment key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
