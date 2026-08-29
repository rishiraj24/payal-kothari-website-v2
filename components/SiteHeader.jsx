"use client";

import { useEffect, useState } from "react";
import NavLink from "./NavLink";

const NAV_LINKS = [
  { key: "home", href: "/", label: "Home" },
  { key: "about", href: "/about", label: "About Me" },
  { key: "method", href: "/4r-method", label: "The 4R Method" },
  { key: "contact", href: "/contact", label: "Contact" },
];

function NavRow({ active, ctaLabel, ctaHref }) {
  return (
    <>
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.key}
          href={link.href}
          className="rail-link"
          style={active === link.key ? { color: "var(--pk-blue)" } : undefined}
        >
          {link.label}
        </NavLink>
      ))}
      <NavLink
        href={ctaHref}
        className="btn btn-primary btn-pill"
        style={{ flexShrink: 0, whiteSpace: "nowrap" }}
      >
        {ctaLabel}
      </NavLink>
    </>
  );
}

export function useScrollBar() {
  const [barShown, setBarShown] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY || 0;
    function onScroll() {
      const y = window.scrollY || 0;
      const last = lastY;
      lastY = y;
      if (Math.abs(y - last) < 4) return;
      const shown = y > 260 && y < last;
      setBarShown((prev) => (prev === shown ? prev : shown));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return barShown;
}

export function StickyBar({ active, ctaLabel, ctaHref, maxWidth = 1400, cohortNote }) {
  const barShown = useScrollBar();
  return (
    <div
      className="sticky-bar"
      style={{
        transform: barShown ? "translateY(0)" : "translateY(-105%)",
        opacity: barShown ? 1 : 0,
        pointerEvents: barShown ? "auto" : "none",
      }}
    >
      <div
        style={{
          maxWidth,
          margin: "0 auto",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-3)",
          flexWrap: "wrap",
        }}
      >
        <NavLink href="/" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 18 }}>
          Payal Kothari
        </NavLink>
        <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
          {cohortNote && (
            <span style={{ fontSize: 12.5, letterSpacing: "0.04em", opacity: 0.7 }}>{cohortNote}</span>
          )}
          <NavRow active={active} ctaLabel={ctaLabel} ctaHref={ctaHref} />
        </nav>
      </div>
    </div>
  );
}

export function TopNav({ active, ctaLabel, ctaHref, maxWidth = 1400 }) {
  return (
    <div style={{ maxWidth, margin: "0 auto", padding: "0 24px", width: "100%", boxSizing: "border-box" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-3) 0",
          flexWrap: "wrap",
          gap: "var(--space-3)",
        }}
      >
        <NavLink href="/" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 20 }}>
          Payal Kothari
        </NavLink>
        <nav style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
          <NavRow active={active} ctaLabel={ctaLabel} ctaHref={ctaHref} />
        </nav>
      </div>
      <div style={{ height: 1, background: "var(--color-divider)" }} />
    </div>
  );
}

/** Simple pages (no hero-screen constraint): sticky bar (optional) + top nav. */
export default function SiteHeader({
  active = null,
  ctaLabel = "Start your reset",
  ctaHref = "/4-week-gut-reset#apply",
  sticky = false,
  maxWidth = 1400,
  cohortNote,
}) {
  return (
    <>
      {sticky && (
        <StickyBar active={active} ctaLabel={ctaLabel} ctaHref={ctaHref} maxWidth={maxWidth} cohortNote={cohortNote} />
      )}
      <TopNav active={active} ctaLabel={ctaLabel} ctaHref={ctaHref} maxWidth={maxWidth} />
    </>
  );
}
