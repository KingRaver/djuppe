import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found" data-surface="hero">
      <div>
        <p className="section-kicker">404 / Drawing not registered</p>
        <h1 className="display text-[clamp(6rem,24vw,18rem)]">No object.</h1>
        <Link className="mono border-b border-(--surface-control-border) pb-2" href="/">Return to the foundry ↙</Link>
      </div>
    </main>
  );
}
