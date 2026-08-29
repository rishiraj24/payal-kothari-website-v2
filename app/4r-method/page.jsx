"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import NavLink from "@/components/NavLink";
import PageFade from "@/components/PageFade";
import { StickyBar, TopNav } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GutQuiz from "@/components/GutQuiz";
import styles from "./method.module.css";

const CTA_EMAIL = "contact@payalkothari.com";

const SEGMENTS = [
  { id: "r1", key: "R1", week: "WEEK ONE", verb: "Take it out", name: "Reduce", line: "Take out what is irritating the system, decided from your history — not from a list.", bg: "#d3e0fb", fg: "var(--pk-blue-dark)" },
  { id: "r2", key: "R2", week: "WEEK TWO", verb: "Rebuild the day", name: "Redesign", line: "Meals, timing and the shape of the day, rebuilt around what your gut can handle now.", bg: "#adc6f5", fg: "var(--pk-blue-dark)" },
  { id: "r3", key: "R3", week: "WEEK THREE", verb: "Put it back", name: "Recharge", line: "The nutrients you are short of go back in. Food first, supplements second.", bg: "#5b86e0", fg: "#ffffff" },
  { id: "r4", key: "R4", week: "WEEK FOUR", verb: "Make it hold", name: "Repair", line: "The lining rebuilds, then food comes back in properly — one at a time.", bg: "var(--pk-blue)", fg: "#ffffff" },
];

const STEPS = [
  {
    id: "r1", num: "R1", week: "Week one · take it out", name: "Reduce",
    essence: "Nothing rebuilds while the damage is still arriving.",
    fields: [
      ["What it is", "Taking out what is irritating your system."],
      ["What it is not", "A blanket elimination diet. Most people arriving here have already cut out gluten, dairy or both, and their list of forbidden foods keeps growing. That is not a plan; it is a slow narrowing."],
      ["How it is decided", "From your history and your symptoms, not from a list on the internet. When it started, what you took, what changed, what makes it better, what makes it worse, and how it behaves across a month."],
    ],
    shift: "Bloating and discomfort tend to ease first.",
  },
  {
    id: "r2", num: "R2", week: "Week two · rebuild the day", name: "Redesign",
    essence: "Digestion runs on a clock, and the clock is free to fix.",
    fields: [
      ["What it is", "Rebuilding your meals, your timing and the shape of your day around what your gut can handle right now."],
      ["Why it matters more than people think", "For a lot of guts, when you eat is a bigger lever than what you eat. Digestion runs on a clock. Erratic timing is one of the most common reasons a gut stalls, and fixing it costs nothing."],
      ["The constraint it respects", "Your kitchen, your family, your travel and your budget. Nothing imported. Nothing your household cannot eat at the same table."],
    ],
    shift: "Energy steadies. The afternoon crash softens.",
  },
  {
    id: "r3", num: "R3", week: "Week three · put it back", name: "Recharge",
    essence: "Variety is the dose. Different fibres feed different bacteria.",
    fields: [
      ["What it is", "Putting back the nutrients you are short of."],
      ["Food first", "Fibre from a wide range of plants, because different fibres feed different bacteria and diversity tracks with variety. Supplements only where food genuinely cannot do the job."],
    ],
    shift: "Sleep, skin and mood commonly respond here.",
  },
  {
    id: "r4", num: "R4", week: "Week four · make it hold", name: "Repair",
    essence: "The step everybody skips is the step that makes it last.",
    fields: [
      ["What it is", "Giving the lining the time and the materials to rebuild, and then bringing food back in properly."],
      ["The step everybody skips", "Reintroduction. One food at a time, in a defined order, watching for what comes back. Done badly, it is the reason results from elimination diets never last. Done well, it is the reason you leave knowing what your body actually tolerates rather than being frightened of everything."],
    ],
    shift: "You stop guessing.",
  },
];

const GoIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h13M13 7l5 5-5 5"></path></svg>
);
const ChevronIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M9 5l7 7-7 7"></path></svg>
);

const footerColumns = [
  { title: "Quick Links", links: [
    { label: "Home", href: "/" },
    { label: "About Payal", href: "/about" },
    { label: "The Book", href: "/#book" },
    { label: "Contact", href: "/contact" },
  ]},
  { title: "The Method", links: [
    { label: "R1. Reduce", href: "#r1" },
    { label: "R2. Redesign", href: "#r2" },
    { label: "R3. Recharge", href: "#r3" },
    { label: "R4. Repair", href: "#r4" },
  ]},
];

export default function FourRMethodPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    function onScroll() {
      let next = 0;
      ["r1", "r2", "r3", "r4"].forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) next = i + 1;
      });
      setActive((prev) => (prev === next ? prev : next));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <PageFade>
      <div id="top" style={{ background: "var(--pk-bg)", color: "var(--color-text)", overflowX: "hidden" }}>
        <StickyBar active="method" ctaLabel="Start your reset" ctaHref="/4-week-gut-reset#apply" />
        <TopNav active="method" ctaLabel="Start your reset" ctaHref="/4-week-gut-reset#apply" />

        <div className={styles.stepRail}>
          {["Reduce", "Redesign", "Recharge", "Repair"].map((name, i) => {
            const on = active === i + 1;
            return (
              <a key={name} href={`#r${i + 1}`} style={{ opacity: on ? 1 : 0.45 }}>
                <span>R{i + 1}</span>
                <span className={styles.railBar} style={{ width: on ? 34 : 16, background: on ? "#2554c7" : "rgba(32,30,29,0.35)" }} />
              </a>
            );
          })}
        </div>

        <section style={{ maxWidth: 1400, margin: "0 auto", padding: "54px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40, flexWrap: "wrap" }}>
            <div>
              <span className="tag tag-outline" style={{ whiteSpace: "nowrap" }}>The Method</span>
              <h1 style={{ fontSize: "clamp(46px, 6.4vw, 96px)", lineHeight: 0.98, letterSpacing: "-0.035em", margin: "20px 0 0" }}>The 4R method</h1>
            </div>
            <div style={{ maxWidth: "34ch" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(20px, 1.9vw, 25px)", lineHeight: 1.22, letterSpacing: "-0.01em", color: "var(--pk-blue)", margin: "0 0 10px" }}>
                Reduce. Redesign. Recharge. Repair.
              </p>
              <p style={{ fontSize: 13, letterSpacing: "0.05em", textTransform: "uppercase", opacity: 0.6, margin: 0 }}>
                Developed over thirty-five years · used on over 2,000 people
              </p>
            </div>
          </div>

          <div style={{ position: "relative", marginTop: 44 }}>
            <div className={styles.track}>
              {SEGMENTS.map((s) => (
                <a key={s.id} className={styles.seg} href={`#${s.id}`} style={{ background: s.bg, color: s.fg }}>
                  <span className={styles.segGhost}>{s.key.slice(1)}</span>
                  <div className={styles.segTop}><span>{s.key}</span><span style={{ opacity: 0.6 }}>{s.week}</span></div>
                  <div>
                    <p className={styles.segVerb}>{s.verb}</p>
                    <h2 className={styles.segName}>{s.name}</h2>
                    <p className={styles.segLine}>{s.line}</p>
                  </div>
                  <span className={styles.segGo}>READ {s.key} <GoIcon /></span>
                </a>
              ))}
            </div>
            <span className={styles.joint} style={{ left: "25%" }}><ChevronIcon /></span>
            <span className={styles.joint} style={{ left: "50%" }}><ChevronIcon /></span>
            <span className={styles.joint} style={{ left: "75%" }}><ChevronIcon /></span>
          </div>
        </section>

        <section className={styles.descGrid} style={{ maxWidth: 1400, margin: "0 auto", padding: "130px 24px 0" }}>
          <div>
            <span className="tag tag-outline" style={{ whiteSpace: "nowrap" }}>Why the order</span>
            <h2 style={{ fontSize: "clamp(30px, 3.2vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.025em", margin: "20px 0 0", maxWidth: "20ch" }}>
              Most gut advice is a list. This is a sequence.
            </h2>
            <p style={{ fontSize: 16.5, fontStyle: "italic", lineHeight: 1.5, margin: "22px 0 0", maxWidth: "26ch", opacity: 0.85 }}>And the sequence is the point.</p>
          </div>
          <div>
            <p style={{ fontSize: 19, lineHeight: 1.62, margin: "0 0 22px", maxWidth: "54ch" }}>
              You cannot rebuild a gut lining while the thing damaging it is still on your plate.
            </p>
            <p style={{ fontSize: 15.5, lineHeight: 1.74, margin: "0 0 20px", maxWidth: "62ch", opacity: 0.84 }}>
              You cannot tell what is damaging it from a symptom alone, because bloating has at least nine common causes, and they do not respond to the same treatment. And you cannot put food back safely until the lining is ready for it.
            </p>
            <p style={{ fontSize: 15.5, lineHeight: 1.74, margin: "0 0 30px", maxWidth: "60ch", paddingLeft: 22, borderLeft: "3px solid var(--color-accent-2)", color: "var(--color-accent-2-900)" }}>
              Do these four things in the wrong order, and you get what most people get, which is something that works for six weeks and then stops.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", paddingTop: 26, borderTop: "1px solid var(--color-divider)" }}>
              <NavLink href="/4-week-gut-reset#apply" className="btn btn-primary btn-pill">Apply for the next Reset</NavLink>
              <a className="quiz-link" href="#r1">Or walk through the four steps</a>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1400, margin: "0 auto", padding: "clamp(56px, 6vw, 92px) 24px 0" }}>
          <div className={styles.mitoGrid}>
            <div>
              <span className="tag tag-outline" style={{ whiteSpace: "nowrap" }}>Why this order</span>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(21px, 2.3vw, 32px)", lineHeight: 1.24, letterSpacing: "-0.022em", margin: "20px 0 16px", maxWidth: "24ch" }}>
                Absorption is the whole point. Energy is made downstream of it.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.72, margin: 0, maxWidth: "46ch", opacity: 0.84 }}>
                Food becomes energy inside the mitochondria of your cells — but only from what the gut actually absorbed. Which is why fatigue so often turns out to be a lining problem, not a sleep problem.
              </p>
            </div>
            <figure style={{ margin: 0, position: "relative", aspectRatio: "16/10" }}>
              <Image src="/images/mitochondria.jpeg" alt="A mitochondrion in cross-section" width={700} height={438} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply" }} />
            </figure>
          </div>
        </section>

        <div className={styles.steps} style={{ paddingTop: "clamp(80px, 8vw, 120px)" }}>
          <div className={styles.stepsIntro}>
            <h2 style={{ fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: 1.1, letterSpacing: "-0.025em", margin: 0 }}>The four steps, in order</h2>
          </div>

          {STEPS.map((step, i) => (
            <section key={step.id} id={step.id} className={`${styles.rSec} ${i === STEPS.length - 1 ? styles.rSecLast : ""}`}>
              <div className={styles.rMark}>
                <span className={styles.rDot} />
                <div className={styles.rMarkInner}>
                  <div className={styles.rNum}>{step.num}</div>
                  <p className={styles.rWeek}>{step.week}</p>
                </div>
              </div>
              <div className={styles.rContent}>
                <div className={styles.rHead}>
                  <h3 className={styles.stepName}>{step.name}</h3>
                  <p className={styles.stepEssence}>{step.essence}</p>
                </div>
                <div className={styles.rFields}>
                  {step.fields.map(([label, body]) => (
                    <div key={label}>
                      <p className={styles.fieldLabel}><span className={styles.fieldDot} />{label}</p>
                      <p className={styles.fieldBody}>{body}</p>
                    </div>
                  ))}
                </div>
                <div className={styles.rShift}>
                  <span className={styles.rShiftK}>What usually shifts</span>
                  <p className={styles.rShiftV}>{step.shift}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section style={{ maxWidth: 1400, margin: "0 auto", padding: "110px 24px 0" }}>
          <p style={{ fontSize: "clamp(20px, 2.1vw, 27px)", fontStyle: "italic", lineHeight: 1.5, letterSpacing: "-0.01em", margin: 0, maxWidth: "46ch" }}>
            That last line in each step describes what commonly happens, not what is guaranteed. Anyone who promises you a specific outcome on a body they have not assessed is guessing.
          </p>
        </section>

        <section style={{ background: "var(--pk-blue)", borderRadius: "var(--radius-panel)", maxWidth: 1400, margin: "120px auto 0", padding: "84px 56px", textAlign: "center" }}>
          <p style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#ffffff", opacity: 0.7, margin: "0 0 20px" }}>The 4 Week Gut Reset</p>
          <h2 style={{ fontSize: "clamp(28px, 3.2vw, 42px)", lineHeight: 1.22, letterSpacing: "-0.02em", color: "#ffffff", maxWidth: "26ch", margin: "0 auto 16px" }}>
            The 4 Week Gut Reset is the 4R method, run on you.
          </h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, color: "#ffffff", opacity: 0.85, margin: "0 auto 34px", maxWidth: "44ch" }}>
            One R per week, with an assessment before and a plan for after.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, flexWrap: "wrap" }}>
            <NavLink href="/4-week-gut-reset#apply" className="btn btn-pill btn-white">Apply for the next Reset</NavLink>
            <button className="quiz-link quiz-link-white" style={{ fontSize: 13.5 }} onClick={() => setQuizOpen(true)}>Or take the 2-minute gut quiz</button>
          </div>
          <p style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "#ffffff", opacity: 0.72, margin: "30px 0 0" }}>
            Next cohort begins 15 September · 12 places
          </p>
        </section>

        <SiteFooter columns={footerColumns} ctaEmail={CTA_EMAIL} />
        <GutQuiz open={quizOpen} onClose={() => setQuizOpen(false)} />
      </div>
    </PageFade>
  );
}
