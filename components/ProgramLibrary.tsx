"use client";
import { useMemo, useState } from "react";
import { programCategories, programs, type ProgramCategory } from "@/lib/content";

export function ProgramLibrary() {
  const [cat, setCat] = useState<ProgramCategory | "all">("all");
  const rows = useMemo(() => (cat === "all" ? programs : programs.filter((p) => p.category === cat)), [cat]);
  const count = (c: ProgramCategory) => programs.filter((p) => p.category === c).length;

  return (
    <div className="lib">
      <div className="lib-filter" role="group" aria-label="Filter programs by category">
        <button aria-pressed={cat === "all"} onClick={() => setCat("all")}>
          All programs <span className="n">{programs.length}</span>
        </button>
        {programCategories.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c} <span className="n">{count(c)}</span>
          </button>
        ))}
      </div>
      <div style={{ overflowX: "auto" }}>
        <table className="lib-table" key={cat}>
          <caption className="sr-only">Library programs and their billing codes</caption>
          <thead>
            <tr>
              <th scope="col">Program</th>
              <th scope="col" className="hide-sm">Key</th>
              <th scope="col">Codes</th>
              <th scope="col" className="hide-sm">Counted per</th>
            </tr>
          </thead>
          <tbody>
            {(cat === "all" ? programCategories : [cat]).flatMap((c) => {
              const list = rows.filter((p) => p.category === c);
              const out = [];
              if (cat === "all") out.push(
                <tr key={`g-${c}`} className="grp"><td colSpan={4}>{c}</td></tr>,
              );
              list.forEach((p, i) => out.push(
                <tr key={p.key} style={{ ["--i" as string]: i }}>
                  <td>
                    <span className="pname">{p.name}</span>
                    {p.isDefault && <span className="tag tag-accent def" title="In every organization's catalogue from day one">Default</span>}
                  </td>
                  <td className="hide-sm"><code>{p.key}</code></td>
                  <td className="codes">{p.codes.map((code) => <code key={code}>{code}</code>)}</td>
                  <td className="hide-sm">{p.counted}</td>
                </tr>,
              ));
              return out;
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
