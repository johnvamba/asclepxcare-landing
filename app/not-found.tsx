import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <main className="wrap" style={{ minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24 }}>
      <BrandLogo />
      <span className="eyebrow">404 · page not found</span>
      <h1 className="display" style={{ maxWidth: "14ch" }}>This sheet isn&apos;t in the <em>drawing set.</em></h1>
      <p className="lede">The page may have moved. The product, programs and pricing are all on the home page.</p>
      <Link className="btn btn-primary" href="/" style={{ width: "max-content" }}>Go to the home page</Link>
    </main>
  );
}
