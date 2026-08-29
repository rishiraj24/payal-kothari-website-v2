"use client";

import { useState } from "react";
import Image from "next/image";
import NavLink from "@/components/NavLink";
import PageFade from "@/components/PageFade";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import styles from "./contact.module.css";

const CTA_EMAIL = "contact@payalkothari.com";
const PHONE = "+91 9619323533";

const TOPICS = ["The 4 Week Reset", "Corporate", "Schools", "Sports", "Press", "The Retreat", "Something else"];

const DETAILS = [
  { label: "Email", value: CTA_EMAIL, href: `mailto:${CTA_EMAIL}`, icon: "M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9zm0 .8 9 5.7 9-5.7" },
  { label: "Phone", value: PHONE, href: "tel:+919619323533", icon: "M4 6c0-1.1.9-2 2-2h1.6c.8 0 1.5.5 1.8 1.3l.8 2.2c.2.7 0 1.4-.6 1.8l-1 .7a10 10 0 0 0 4.4 4.4l.7-1c.4-.6 1.1-.8 1.8-.6l2.2.8c.8.3 1.3 1 1.3 1.8V18c0 1.1-.9 2-2 2h-.5C10.6 20 4 13.4 4 6.5V6z" },
  { label: "Address", value: "Lower Parel, Mumbai", href: "https://maps.google.com/?q=Lower+Parel+Mumbai", icon: "M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11zm0-8.2a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z" },
];

const footerColumns = [
  { title: "Quick Links", links: [
    { label: "Home", href: "/" },
    { label: "About Payal", href: "/about" },
    { label: "The 4R Method", href: "/4r-method" },
    { label: "The Book", href: "/#book" },
  ]},
  { title: "Work with me", links: [
    { label: "The 4 Week Gut Reset", href: "/4-week-gut-reset" },
    { label: "What is included", href: "/4-week-gut-reset#included" },
    { label: "How applying works", href: "/4-week-gut-reset#apply" },
    { label: "Contact", href: "#top" },
  ]},
];

// Stub — swap this out for a real API call (e.g. POST /api/contact) once a
// backend exists. Today it just opens a pre-filled email, matching the
// original design's behavior.
async function submitContactForm(data) {
  const subject = encodeURIComponent(`Website enquiry — ${data.topic}`);
  const body = encodeURIComponent(
    [`Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`, `About: ${data.topic}`, "", data.message].join("\n")
  );
  window.location.href = `mailto:${CTA_EMAIL}?subject=${subject}&body=${body}`;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    submitContactForm({ name, email, phone, topic, message });
  }

  const sendNote = name && email ? "Opens your mail app with this filled in." : "Replies within two working days.";

  return (
    <PageFade>
      <div id="top" style={{ background: "var(--pk-bg)", color: "var(--color-text)", overflowX: "hidden" }}>
        <SiteHeader active="contact" ctaLabel="Apply for the Reset" ctaHref="/4-week-gut-reset#apply" maxWidth={1240} />

        <section className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <span className="tag tag-outline">Contact</span>
            <h1 style={{ fontSize: "clamp(44px, 6vw, 88px)", lineHeight: 0.98, letterSpacing: "-0.034em", margin: "24px 0 0" }}>Get in touch</h1>
            <p className={styles.lede} style={{ marginTop: 26 }}>
              Questions about gut health, the Reset, corporate programmes or speaking. Reach out and someone will come back to you within two working days.
            </p>
          </div>
          <figure
            style={{
              margin: 0, borderRadius: "var(--radius-photo)", overflow: "hidden", background: "white",
              boxShadow: "var(--shadow-md)", aspectRatio: "4/3.4", position: "relative",
            }}
          >
            <Image
              src="/images/contact-gut-hero.jpg"
              alt="Glowing gut microbiome and digestive health illustration"
              fill
              sizes="(max-width: 1000px) 100vw, 45vw"
              style={{ objectFit: "cover" }}
              priority
            />
          </figure>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(56px, 6.5vw, 96px)" }}>
          <div className={styles.mainGrid}>
            <div className={styles.mainGridLeft}>
              <p className={styles.eyebrow}>Reach out directly</p>
              <h2 style={{ fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.12, letterSpacing: "-0.024em", margin: "14px 0 0" }}>Contact details</h2>
              <p style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.78, margin: "16px 0 0", maxWidth: "34ch" }}>
                Two working days is the honest answer on replies. Clinical questions get answered on the application call, not over email.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 34 }}>
                {DETAILS.map((d) => (
                  <div key={d.label} style={{ display: "flex", gap: 18, alignItems: "flex-start", padding: "18px 0", borderBottom: "1px solid var(--color-divider)" }}>
                    <span style={{ flex: "none", width: 44, height: 44, borderRadius: 999, background: "var(--pk-blue-light)", color: "var(--pk-blue)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d.icon}></path></svg>
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                      <span className={styles.detK}>{d.label}</span>
                      <a className={styles.detV} href={d.href} style={{ wordBreak: "break-word" }}>{d.value}</a>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 30 }}>
                <span className={styles.detK}>Follow along</span>
                <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                  <a href="https://www.instagram.com/payalkotharinutrition/" aria-label="Instagram" style={{ width: 42, height: 42, borderRadius: 999, background: "var(--pk-blue)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none"></circle></svg>
                  </a>
                  <a href="https://www.linkedin.com/in/payal-kothari-9808a216a/" aria-label="LinkedIn" style={{ width: 42, height: 42, borderRadius: 999, background: "var(--pk-blue)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="7.5" cy="7" r="1" fill="currentColor" stroke="none"></circle><path d="M7.5 10.5v7M12 17.5v-7M12 13.5c0-1.7 1.2-3 2.9-3s2.9 1.3 2.9 3v4"></path></svg>
                  </a>
                  <a href="https://www.youtube.com/channel/UCzjILPXLKZQbUbH0VdfomFQ" aria-label="YouTube" style={{ width: 42, height: 42, borderRadius: 999, background: "var(--pk-blue)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="6" width="18" height="12" rx="3.5"></rect><path d="M11 9.5l4 2.5-4 2.5v-5z" fill="currentColor" stroke="none"></path></svg>
                  </a>
                </div>
              </div>
            </div>

            <div style={{ padding: "clamp(36px, 4vw, 56px)" }}>
              <p className={styles.eyebrow}>Send a message</p>
              <h2 style={{ fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.12, letterSpacing: "-0.024em", margin: "14px 0 0", maxWidth: "22ch" }}>Tell me what is going on.</h2>
              <div style={{ marginTop: 24, padding: "20px 22px", borderRadius: "var(--radius-soft)", background: "var(--pk-blue-light)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
                <p style={{ fontSize: 15, lineHeight: 1.6, margin: 0, color: "var(--pk-blue-dark)", maxWidth: "38ch" }}>
                  Working with Payal one to one? The application is faster than this form — it asks the questions she needs answered anyway.
                </p>
                <NavLink href="/4-week-gut-reset#apply" className="btn btn-primary btn-pill">Apply for the next Reset</NavLink>
              </div>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 30 }}>
                <div className={styles.nameRow}>
                  <label className={styles.fl}>
                    <span>Name</span>
                    <input className={styles.inp} type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label className={styles.fl}>
                    <span>Email</span>
                    <input className={styles.inp} type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </label>
                </div>
                <div className={styles.nameRow}>
                  <label className={styles.fl}>
                    <span>Phone</span>
                    <input className={styles.inp} type="tel" placeholder="+91" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </label>
                  <label className={styles.fl}>
                    <span>What is this about</span>
                    <select className={`${styles.inp} ${styles.sel}`} value={topic} onChange={(e) => setTopic(e.target.value)}>
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className={styles.fl}>
                  <span>Message</span>
                  <textarea
                    className={`${styles.inp} ${styles.textarea}`}
                    placeholder="Symptoms, timelines, what you have already tried — as much or as little as you like."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap", marginTop: 8 }}>
                  <button type="submit" className="btn btn-primary btn-pill">Send</button>
                  <span style={{ fontSize: 13, opacity: 0.62 }}>{sendNote}</span>
                </div>
              </form>
            </div>
          </div>
        </section>

        <SiteFooter maxWidth={1240} columns={footerColumns} ctaEmail={CTA_EMAIL} phone={PHONE} topMargin={96} />
      </div>
    </PageFade>
  );
}
