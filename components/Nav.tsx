"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { demoHref, site } from "@/site.config";

const links = [
  { href: "#product", label: "Product" },
  { href: "#programs", label: "Programs" },
  { href: "#monitoring", label: "Monitoring" },
  { href: "#fhir", label: "Interoperability" },
  { href: "#security", label: "Security" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline the section currently in view.
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${stuck || open ? " is-stuck" : ""}`}>
      <div className="wrap nav-in">
        <BrandLogo />
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          {site.appUrl && (
            <a className="btn btn-sm" href={site.appUrl}>Sign in</a>
          )}
          <a className="btn btn-sm btn-primary" href={demoHref}>
            Book a demo <ArrowRight className="go" size={16} strokeWidth={1.5} />
          </a>
        </div>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>
      <div id="nav-sheet" className={`nav-sheet${open ? " is-open" : ""}`}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</a>
            </li>
          ))}
          <li>
            <a className="btn btn-primary" href={demoHref} tabIndex={open ? 0 : -1}>Book a demo</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
