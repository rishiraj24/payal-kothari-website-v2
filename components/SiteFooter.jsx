import NavLink from "./NavLink";

const SOCIALS = [
  {
    href: "https://www.instagram.com/payalkotharinutrition/",
    label: "Instagram",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5"></rect>
        <circle cx="12" cy="12" r="4.2"></circle>
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none"></circle>
      </>
    ),
  },
  {
    href: "https://www.facebook.com/payalkotharinutrition/",
    label: "Facebook",
    path: <path d="M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V13H9v3h2v6h3v-6h2.2l.6-3H14v-2c0-.5.3-1 .9-1H16V8z"></path>,
  },
  {
    href: "https://www.youtube.com/channel/UCzjILPXLKZQbUbH0VdfomFQ",
    label: "YouTube",
    path: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="3"></rect>
        <path d="M11 9.5l4 2.5-4 2.5v-5z" fill="currentColor" stroke="none"></path>
      </>
    ),
  },
  {
    href: "https://www.linkedin.com/in/payal-kothari-9808a216a/",
    label: "LinkedIn",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3"></rect>
        <circle cx="7.5" cy="8" r="0.9" fill="currentColor" stroke="none"></circle>
        <path d="M7.5 11v6M11 11v6M11 13.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V17"></path>
      </>
    ),
  },
];

export default function SiteFooter({
  maxWidth = 1400,
  columns,
  ctaEmail = "contact@payalkothari.com",
  phone = "+91 7506255766",
  socials = SOCIALS,
  topMargin = 64,
}) {
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <footer style={{ marginTop: topMargin, padding: "64px 24px 32px" }}>
      <div style={{ maxWidth, margin: "0 auto" }}>
        <div
          className="foot-grid"
          style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(3, 1fr)", gap: 40 }}
        >
          <div>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 18, margin: "0 0 12px" }}>
              Payal Kothari
            </p>
            <p className="text-muted" style={{ fontSize: 13, maxWidth: "30ch", margin: 0 }}>
              Certified gut health nutritionist, bestselling author and NLP master practitioner, based in Mumbai.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
              {socials.map((s) => (
                <a key={s.label} className="social-ico" href={s.href} aria-label={s.label}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
                    {s.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.6, margin: "0 0 16px" }}>
                {col.title}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {col.links.map((l) =>
                  l.href.startsWith("#") || l.href.startsWith("mailto:") || l.href.startsWith("tel:") ? (
                    <a key={l.label} className="foot-link" href={l.href}>
                      {l.label}
                    </a>
                  ) : (
                    <NavLink key={l.label} className="foot-link" href={l.href}>
                      {l.label}
                    </NavLink>
                  )
                )}
              </div>
            </div>
          ))}

          <div>
            <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.6, margin: "0 0 16px" }}>
              Contact
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a className="foot-link" href={`mailto:${ctaEmail}`}>
                {ctaEmail}
              </a>
              <a className="foot-link" href={phoneHref}>
                {phone}
              </a>
              <span className="foot-link" style={{ opacity: 0.75 }}>
                Lower Parel, Mumbai
              </span>
            </div>
          </div>
        </div>
        <div style={{ height: 1, background: "var(--color-divider)", marginTop: 48 }} />
        <p className="text-muted" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", paddingTop: 16, margin: 0 }}>
          © 2026 Payal Kothari. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
