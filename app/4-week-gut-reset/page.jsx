"use client";

import { useState } from "react";
import Image from "next/image";
import NavLink from "@/components/NavLink";
import PageFade from "@/components/PageFade";
import { StickyBar, TopNav } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GutQuiz from "@/components/GutQuiz";
import styles from "./reset.module.css";

const CTA_EMAIL = "contact@payalkothari.com";
const MAILTO = `mailto:${CTA_EMAIL}?subject=Application%20-%204%20Week%20Gut%20Reset`;
const START_DATE = "15 September";
const PLACES = 12;
const COHORT = "September 2026";

const HERO_WEEKS = [
  { week: "Week one", name: "Reduce", bg: "#dbe6fb", fg: "#15306f" },
  { week: "Week two", name: "Redesign", bg: "#a9c4f2", fg: "#15306f" },
  { week: "Week three", name: "Recharge", bg: "#4a7ad8", fg: "#ffffff" },
  { week: "Week four", name: "Repair", bg: "#2554c7", fg: "#ffffff" },
];

const CREDENTIALS = [
  "Certified Gut Health Nutritionist",
  "NLP Master Practitioner",
  "Author, The Gut and Mind Connection",
  "Nutritionist, American School of Bombay",
  "20 years · 5,000+ people",
];

const TICK_TEXT = [
  "You are bloated by the afternoon, whatever you ate.",
  "Your reports came back normal and nothing changed.",
  "You plan your day around where the bathroom is.",
  "You are tired after eight hours of sleep.",
  "Your skin flares and you have stopped linking it to anything.",
  "You have a chemist you can reach at ten at night.",
  "Your weight will not move on a diet that used to work.",
  "You took a long course of antibiotics and never felt right after.",
  "Your periods, mood or focus swing with your digestion.",
  "You have quietly cut out food you used to enjoy.",
];

const RSTEPS = [
  { key: "R1", name: "Reduce", week: "Week one", line: "Take out what is irritating your system — yours specifically, not a generic list.", href: "/4r-method#r1", bg: "#dbe6fb", fg: "#15306f", radius: "32px 6px 6px 32px" },
  { key: "R2", name: "Redesign", week: "Week two", line: "Rebuild the plate around what your gut can actually use.", href: "/4r-method#r2", bg: "#a9c4f2", fg: "#15306f", radius: "6px" },
  { key: "R3", name: "Recharge", week: "Week three", line: "Put the right bacteria back, and then feed them properly.", href: "/4r-method#r3", bg: "#4a7ad8", fg: "#ffffff", radius: "6px" },
  { key: "R4", name: "Repair", week: "Week four", line: "Rebuild the lining, then bring food back one at a time.", href: "/4r-method#r4", bg: "#2554c7", fg: "#ffffff", radius: "6px 32px 32px 6px" },
];

const WEEKS = [
  ["Before day one", "The Gut Audit", "Ninety minutes on your history, symptoms, medication and reports. Your baseline Gut Score is taken here.", "You get a straight answer about what is actually going on."],
  ["Week one · R1", "Reduce", "Your protocol starts. We take out what is irritating your system specifically, and you log five days out of seven.", "Bloating and afternoon heaviness usually ease first."],
  ["Week two · R2", "Redesign", "The Kitchen Pharmacy goes live — meal architecture for your kitchen, your schedule, your travel.", "Energy steadies and the post-meal crash softens."],
  ["Week three · R3", "Recharge", "Bacteria are put back and fed. This is the week with the wedding in it, so the Playbook comes out.", "Regularity, sleep and skin commonly respond here."],
  ["Week four · R4", "Repair", "The lining rebuilds and reintroduction begins — one food at a time, in a defined order.", "You stop guessing about food."],
  ["After day 28", "The Hold Plan", "Second Gut Score, the Reintroduction Map and a 90 Day Hold Plan written for the months after.", "You leave with a method, not a dependency."],
].map(([when, focus, does, shift], i) => ({ when, focus, does, shift, n: String(i + 1).padStart(2, "0"), side: i % 2 ? "r" : "l" }));

const GIVES = [
  ["The Gut Audit", "Ninety minutes before week one. Your full history, symptoms, medication and reports, read properly.", "[₹15,000]"],
  ["Your 4R protocol", "Written for your body, your kitchen and your schedule — after the Audit, not before it.", "[₹20,000]"],
  ["Four consultations with me", "One a week. Me, not an associate. Evening and weekend slots exist.", "[₹32,000]"],
  ["The Kitchen Pharmacy", "Meal architecture, not a chart. What to cook, in what order, and why it is on the plate.", "[₹12,000]"],
  ["Every version of every meal", "Pure vegetarian, Jain, and no onion no garlic. Built in, not adapted afterwards.", "[₹6,000]"],
  ["Eat Out, Travel & Wedding Playbook", "What to order, what to carry, and what to do the morning after the dinner you could not control.", "[₹6,000]"],
  ["WhatsApp access", "For the question at nine at night. Four weeks of it.", "[₹10,000]"],
  ["Gutavatar products", "Where a supplement is genuinely needed, it is included. Not sold on top.", "[₹8,500]"],
  ["Gut Score, twice", "A measured baseline and a measured end point, so the result is a number and not a feeling.", "[₹5,000]"],
  ["The Reintroduction Map", "The order in which food comes back, and what to watch for as it does.", "[₹6,000]"],
  ["The 90 Day Hold Plan", "What you do for the three months after the four weeks end.", "[₹7,500]"],
  ["Your file, written up", "Everything found, changed and learned about your body, yours to keep and to show a doctor.", "[₹3,000]"],
].map(([title, body, value], i) => ({ title, body, value, n: String(i + 1).padStart(2, "0") }));

const BONUSES = [
  ["Bonus one", "The household briefing", "A thirty minute call with whoever actually cooks in your house. Protocols fail in kitchens, not in consultations.", "Value [₹5,000]"],
  ["Bonus two", "The wedding week rescue", "One emergency re-plan, used whenever your month turns out to have an event in it. It usually does.", "Value [₹4,000]"],
  ["Bonus three", "The direct line", "Every message is answered by me. There is no team behind this account.", "Value [priceless, and I mean that literally]"],
  ["And one more", "Alumni Reboot, for life", "A one week refresh you can run twice a year, free, for as long as you want it.", "Value [₹9,000 a year]"],
].map(([n, title, body, value]) => ({ n, title, body, value }));

const PROMISE = [
  "Attend all four consultations.",
  "Follow the protocol you were given.",
  "Log at least five days out of seven.",
  "Complete both Gut Score assessments.",
].map((text, i) => ({ text, n: String(i + 1).padStart(2, "0") }));

const NOT_FOR = [
  ["You want a chart, not a conversation.", "If you are looking for a diet chart to follow without being assessed, this is the wrong thing to buy. The Audit is the product."],
  ["You want a number on the scale by Friday.", "I am not the person. Weight moves here as a consequence of the gut working, not as the target."],
  ["You want me instead of your doctor.", "If you are being treated for an active condition and want me to replace that treatment, I will say no. I work alongside them."],
  ["This month is already impossible.", "A move, a newborn, an exam month — apply for the next cohort instead. Half-doing four weeks wastes your money."],
].map(([lead, text], i) => ({ lead, text, n: String(i + 1).padStart(2, "0") }));

const QUOTES = [
  ["“I was constantly battling stomach pain and unpredictable flare ups. Within a few weeks of following my plan, my IBS symptoms eased dramatically. I finally feel in control of my life.”", "Karan, 35, Dubai · IBS"],
  ["“Acid reflux used to ruin my days. After following the 4R protocol, which took out my trigger foods, I have had lasting relief and better digestion.”", "Divya, 33 · acidity and reflux"],
  ["“I used to feel bloated after almost every meal. With the reset and some dietary changes I now feel light and comfortable through the day.”", "Aditya, 29 · bloating"],
  ["“Years of discomfort and irregularity. A plan built for me, and regular movements, better absorption. I feel lighter and more energetic every day.”", "Neeru, 47 · constipation"],
  ["“As a teenager with PCOS I had weight gain, cystic acne and irregular periods. My periods are regular, I lost 14 kilos, and I have confidence in my own skin.”", "Anika, 19 · PCOS"],
  ["“I lost 14 kilos in 12 weeks without dieting. Her NLP work did as much as the food did.”", "Sonal Shah, 34 · weight that would not move"],
].map(([quote, who]) => ({ quote, who }));

const STEPS = [
  ["Apply", "Four minutes of questions about what is going on. No payment at this stage."],
  ["I read it", "Every application, myself. If the Reset is wrong for you, I will tell you and say why."],
  ["A short call", "Fifteen minutes to hear the whole picture and to tell you what the four weeks would involve for you. Cost is discussed here."],
  ["Book the Audit", "You take a place in the cohort and we schedule your ninety minutes before week one begins."],
].map(([title, body], i) => ({ title, body, n: String(i + 1).padStart(2, "0") }));

const FAQ_DATA = [
  ["What actually happens in the ninety minutes of the Gut Audit?", "We go through when it began, what you took, what changed and what you have already tried — plus medication, sleep, stress and your reports. It is a clinical conversation, not a form. You leave with a straight answer and a Gut Score, and your protocol is written from it."],
  ["How much time does this take each week?", "One consultation, cooking that looks like your normal cooking with different components, and about two minutes a day of logging. It is not a second job. If a week is going to be impossible, tell me on the call and we start you in the next cohort."],
  ["Can my partner or family eat the same food?", "Largely yes, and that is deliberate — protocols that need a separate kitchen do not survive week two. The household briefing call exists for exactly this."],
  ["What if I travel or miss a consultation?", "Consultations are on video and move to evenings or weekends when they need to. A missed one is rescheduled inside the same week — the order of the four Rs is the part that cannot slip."],
  ["What happens on day 29?", "You have a second Gut Score, a Reintroduction Map and a 90 Day Hold Plan. Most people carry on without me from there, which is the point. If your score has not moved, the Four Week Promise applies and we keep going."],
];

const footerColumns = [
  { title: "Quick Links", links: [
    { label: "Home", href: "/" },
    { label: "About Payal", href: "/about" },
    { label: "The 4R Method", href: "/4r-method" },
    { label: "Contact", href: "/contact" },
  ]},
  { title: "The Reset", links: [
    { label: "What is included", href: "#included" },
    { label: "The Four Week Promise", href: "#promise" },
    { label: "How applying works", href: "#apply" },
    { label: "Questions", href: "#faq" },
  ]},
];

export default function FourWeekGutResetPage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [checked, setChecked] = useState({});
  const [openFaq, setOpenFaq] = useState(-1);

  const nChecked = Object.values(checked).filter(Boolean).length;
  const tickLine =
    nChecked === 0
      ? "Most people who apply tick five or six of these without thinking about it."
      : nChecked <= 2
        ? nChecked + " ticked. Even two of these, running for months, is worth reading further about."
        : nChecked <= 5
          ? nChecked + " ticked. That is a pattern, not a run of bad days — and patterns have causes you can find."
          : nChecked + " ticked. This is exactly the person the four weeks were built for.";
  const tickColor = nChecked >= 3 ? "#1d3f99" : "rgba(32,30,29,0.75)";

  return (
    <PageFade>
      <div id="top" style={{ background: "var(--pk-bg)", color: "var(--color-text)", overflowX: "hidden" }}>
        <StickyBar active={null} ctaLabel="Apply for the Reset" ctaHref={MAILTO} maxWidth={1400} cohortNote={`Begins ${START_DATE} · ${PLACES} places`} />
        <TopNav active={null} ctaLabel="Apply for the next Reset" ctaHref={MAILTO} maxWidth={1400} />

        <section className={`${styles.wrap} ${styles.twoCol}`} style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 64, alignItems: "center", paddingTop: "clamp(48px, 6vw, 86px)" }}>
          <div>
            <span className="tag tag-outline" style={{ whiteSpace: "nowrap" }}>Applications open · Cohort {COHORT}</span>
            <h1 style={{ fontSize: "clamp(44px, 5.6vw, 84px)", lineHeight: 0.98, letterSpacing: "-0.032em", margin: "24px 0 0" }}>The 4 Week<br />Gut Reset</h1>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(20px, 2.1vw, 28px)", lineHeight: 1.25, letterSpacing: "-0.012em", color: "var(--pk-blue)", margin: "20px 0 18px", maxWidth: "24ch" }}>
              One month. One protocol written for your body, not for a category.
            </p>
            <p className={styles.lede} style={{ margin: "0 0 30px", maxWidth: "46ch" }}>
              Me in your corner the whole way through — the Audit, the protocol, four consultations, and a plan for the day after it ends.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", paddingTop: 26, borderTop: "1px solid var(--color-divider)" }}>
              <a className="btn btn-primary btn-pill" href={MAILTO}>Apply for the next Reset</a>
              <a className="quiz-link" href="#included">See everything included</a>
            </div>
            <p style={{ fontSize: 12.5, letterSpacing: "0.04em", opacity: 0.68, margin: "18px 0 0" }}>Begins {START_DATE}. {PLACES} places. I read every application myself.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {HERO_WEEKS.map((w) => (
              <div key={w.week} className={styles.heroNote} style={{ background: w.bg, color: w.fg }}>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.75 }}>{w.week}</span>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(20px, 2vw, 27px)", letterSpacing: "-0.02em" }}>{w.name}</span>
              </div>
            ))}
            <p style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.6, margin: "8px 0 0", textAlign: "right" }}>The 4R method, run on one person at a time.</p>
          </div>
        </section>

        <section style={{ background: "var(--pk-blue)", color: "#ffffff", marginTop: "clamp(70px, 8vw, 110px)", padding: "30px 24px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "26px 40px", flexWrap: "wrap" }}>
            {CREDENTIALS.map((c) => (
              <span key={c} style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13.5, letterSpacing: "0.01em", opacity: 0.92 }}>{c}</span>
            ))}
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>Is this you?</p>
          <h2 className={styles.h2}>Tick the ones that sound like your week.</h2>
          <div className={styles.tickGrid}>
            {TICK_TEXT.map((text, i) => (
              <button
                key={text}
                className={`${styles.tick} ${checked[i] ? styles.tickOn : ""}`}
                onClick={() => setChecked((s) => ({ ...s, [i]: !s[i] }))}
              >
                <span className={styles.tickBox}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5.2 5.2L20 7"></path></svg>
                </span>
                <span>{text}</span>
              </button>
            ))}
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.6, fontStyle: "italic", margin: "34px 0 0", maxWidth: "52ch", color: tickColor }}>{tickLine}</p>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <div className={styles.twoCol} style={{ gridTemplateColumns: "0.9fr 1.1fr", gap: 64, alignItems: "start" }}>
            <div>
              <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>Why nothing has worked so far</p>
              <h2 className={styles.h2} style={{ maxWidth: "16ch" }}>You have been told your reports are normal.</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <p className={styles.body} style={{ margin: 0 }}>
                So you have learned to work around it. You skip the dal at dinner. You know which meals will cost you the evening. And you have stopped bringing it up, because everyone says the same two things. Drink more water. Manage your stress.
              </p>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(21px, 2.3vw, 30px)", lineHeight: 1.35, letterSpacing: "-0.018em", margin: "8px 0", maxWidth: "24ch", color: "var(--pk-blue-dark)" }}>
                Normal reports mean no disease was found. They do not mean your gut is working.
              </p>
              <p className={styles.body} style={{ margin: 0 }}>
                Between disease and health there is a very wide space, and most people are living in it. That space has causes — old antibiotics, an irritated lining, bacteria that have been outnumbered, a decade of absorbed stress. Causes can be worked on. That is the space I work in.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>What is actually going wrong</p>
          <h2 className={styles.h2} style={{ maxWidth: "20ch" }}>A lining one cell thick, deciding what gets into you.</h2>
          <div className={styles.diag}>
            <figure style={{ margin: 0, position: "relative", aspectRatio: "4/3" }}>
              <Image src="/images/villi-junction.jpeg" alt="Villi and a tight junction between two cells of the intestinal lining" width={600} height={450} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply" }} />
              <figcaption style={{ position: "absolute", bottom: -36, fontSize: 12.5, lineHeight: 1.55, opacity: 0.6, maxWidth: "44ch" }}>The villi, and the junction between two cells of the lining — magnified.</figcaption>
            </figure>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 24 }}>
              <p className={styles.body} style={{ margin: 0 }}>
                The wall of your small intestine is a single layer of cells, held together by junctions that are supposed to stay shut. Above them sit the villi — the folds that do the absorbing. When the lining is irritated for long enough, the villi flatten and the junctions loosen.
              </p>
              <p className={styles.body} style={{ margin: 0 }}>
                Two things follow. You stop absorbing properly from food you are eating perfectly well, and things cross the wall that were never meant to — the fatigue, the skin, the joints, the fog that no report explains. This is repairable: the lining renews itself in days, not years.
              </p>
              <a className="quiz-link" href="#" style={{ alignSelf: "flex-start" }}>See the research behind this →</a>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>The 4R method, run on you</p>
          <h2 className={styles.h2} style={{ maxWidth: "20ch" }}>One R a week, in this order, for a reason.</h2>
          <div className={styles.track}>
            {RSTEPS.map((r) => (
              <NavLink key={r.key} className={styles.seg} href={r.href} style={{ background: r.bg, color: r.fg, borderRadius: r.radius }}>
                <span className={styles.segGhost}>{r.key}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.75 }}>{r.week}</div>
                  <p className={styles.segName} style={{ marginTop: 14 }}>{r.name}</p>
                  <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: 0, opacity: 0.85, maxWidth: "22ch" }}>{r.line}</p>
                </div>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", opacity: 0.8 }}>{r.key} →</span>
              </NavLink>
            ))}
          </div>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, margin: "26px 0 0", opacity: 0.8 }}>
            Each step assumes the one before it has landed. <NavLink href="/4r-method">Read the method in full</NavLink>.
          </p>
        </section>

        <figure style={{ margin: "clamp(58px, 6vw, 92px) 0 0", padding: 0, position: "relative", aspectRatio: "24/8" }}>
          <Image src="/images/villi-immune.jpeg" alt="The intestinal lining with immune cells beneath it" width={1400} height={467} style={{ width: "100%", height: "100%", objectFit: "cover", mixBlendMode: "multiply" }} />
          <figcaption className={styles.wrap} style={{ position: "absolute", bottom: -60, fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(15px, 1.5vw, 20px)", lineHeight: 1.4, letterSpacing: "-0.012em", color: "var(--pk-blue-dark)", maxWidth: 640 }}>
            Under the lining sits your immune system, reading everything that crosses. The four Rs work in that order because this is what they are working on.
          </figcaption>
        </figure>

        <section className={`${styles.wrap} ${styles.sec}`} style={{ paddingTop: "clamp(124px, 13vw, 180px)" }}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>What the four weeks look like</p>
          <h2 className={styles.h2} style={{ maxWidth: "18ch" }}>Nothing about this month is a surprise.</h2>
          <div className={styles.zig}>
            <div className={styles.zigSpine} />
            {WEEKS.map((w) => (
              <div key={w.n} className={`${styles.zrow} ${w.side === "r" ? styles.zrowR : ""}`}>
                <div className={styles.zcard}>
                  <div className={styles.zhead}><span className={styles.znum}>{w.n}</span><span className={styles.zwhen}>{w.when}</span></div>
                  <p className={styles.zfocus}>{w.focus}</p>
                  <p className={styles.zdo}>{w.does}</p>
                  <p className={styles.zshift}><span className={styles.zshiftK}>What commonly shifts</span>{w.shift}</p>
                </div>
                <div className={styles.znode} />
              </div>
            ))}
          </div>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, margin: "26px 0 0", maxWidth: "60ch", opacity: 0.82 }}>
            The last line of each step describes what commonly happens, not what is guaranteed. Anyone who promises you a specific outcome on a body they have not assessed is guessing.
          </p>
          <div style={{ marginTop: 30, padding: "20px 24px", borderRadius: "var(--radius-soft)", border: "1px dashed var(--color-accent-2)", display: "flex", gap: 16, alignItems: "baseline", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--color-accent-2-700)", whiteSpace: "nowrap" }}>Open · for Payal</span>
            <span style={{ fontSize: 14.5, lineHeight: 1.65, opacity: 0.85, maxWidth: "66ch" }}>Confirm the week-three focus, and what is measured in the second assessment so the promise wording matches it exactly.</span>
          </div>
          <div style={{ marginTop: 44 }}><a className="btn btn-primary btn-pill" href={MAILTO}>Apply for the next Reset</a></div>
        </section>

        <section id="included" className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>Everything you get</p>
          <h2 className={styles.h2} style={{ maxWidth: "22ch" }}>Twelve pieces, and I use every one of them on you.</h2>
          <div className={styles.giveGrid}>
            <figure style={{ gridColumn: "span 1", gridRow: "span 2", margin: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, minHeight: 320, position: "relative" }}>
              <Image src="/images/digestive-system.jpeg" alt="The digestive system" width={400} height={520} style={{ width: "100%", height: "100%", objectFit: "cover", mixBlendMode: "multiply" }} />
              <figcaption style={{ position: "absolute", bottom: -30, fontSize: 12.5, lineHeight: 1.55, opacity: 0.6 }}>Everything on this list is aimed at one organ.</figcaption>
            </figure>
            {GIVES.map((g) => (
              <div key={g.n} className={styles.give}>
                <span className={styles.giveN}>{g.n}</span>
                <p className={styles.giveT}>{g.title}</p>
                <p className={styles.giveB}>{g.body}</p>
                <span className={styles.giveV}>{g.value}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 34, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, flexWrap: "wrap", paddingTop: 24, borderTop: "2px solid var(--pk-blue)" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(19px, 2vw, 26px)", letterSpacing: "-0.018em" }}>Total value if bought separately</span>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(19px, 2vw, 26px)", letterSpacing: "-0.018em", color: "var(--pk-blue)" }}>[₹1,25,000]</span>
          </div>
          <p style={{ fontSize: 13, opacity: 0.6, margin: "12px 0 0" }}>Figures in brackets are pending confirmation.</p>
          <div style={{ marginTop: 40 }}><a className="btn btn-primary btn-pill" href={MAILTO}>Apply for the next Reset</a></div>
        </section>

        <section style={{ background: "var(--pk-blue)", color: "#ffffff", marginTop: "clamp(84px, 9vw, 130px)", padding: "clamp(64px, 7vw, 96px) 24px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto" }}>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", margin: 0 }}>The bonuses</p>
            <h2 className={styles.h2} style={{ color: "#ffffff", maxWidth: "18ch" }}>Three things nobody else is offering. And one more.</h2>
            <div className={styles.bonusGrid}>
              {BONUSES.map((b) => (
                <div key={b.n} className={styles.bonus}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>{b.n}</span>
                  <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 21, lineHeight: 1.18, letterSpacing: "-0.018em", margin: "14px 0 12px" }}>{b.title}</p>
                  <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: "0 0 18px", opacity: 0.88 }}>{b.body}</p>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12, letterSpacing: "0.06em", opacity: 0.85 }}>{b.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="promise" className={`${styles.wrap} ${styles.sec}`}>
          <div className={styles.twoCol} style={{ background: "white", borderRadius: "var(--radius-panel)", boxShadow: "var(--shadow-lg)", borderTop: "4px solid var(--color-accent-2)", padding: "clamp(40px, 5vw, 72px)", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-accent-2-700)", margin: 0 }}>The Four Week Promise</p>
              <h2 className={styles.h2} style={{ maxWidth: "15ch" }}>If your Gut Score has not moved, I keep going.</h2>
              <p className={styles.body} style={{ margin: "24px 0 0" }}>
                Do the four weeks properly and, if the number has not moved by day 28, I keep working with you at no further cost until it does. Not a refund — refunds send you away with the same gut. Continued work.
              </p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.55, margin: "0 0 20px" }}>What &ldquo;properly&rdquo; means</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {PROMISE.map((p) => (
                  <div key={p.n} style={{ display: "flex", gap: 16, alignItems: "baseline", padding: "14px 18px", borderRadius: 14, background: "var(--color-accent-2-100)" }}>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, color: "var(--color-accent-2-800)", flex: "none" }}>{p.n}</span>
                    <span style={{ fontSize: 15, lineHeight: 1.6 }}>{p.text}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12.5, lineHeight: 1.6, opacity: 0.6, margin: "20px 0 0" }}>
                The promise covers continued work, not a cash refund. It does not apply if consultations are missed or the protocol was not followed, because then there is nothing to judge.
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 28, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-accent-2-700)", margin: 0 }}>Who this is not for</p>
              <h2 className={styles.h2} style={{ maxWidth: "16ch" }}>I turn people down every cohort.</h2>
            </div>
            <p style={{ fontSize: 15.5, lineHeight: 1.7, margin: 0, maxWidth: "34ch", opacity: 0.8 }}>Four honest reasons I would rather say no than take your money.</p>
          </div>
          <div className={styles.noGrid}>
            {NOT_FOR.map((nf) => (
              <div key={nf.n} className={styles.noCard}>
                <span className={styles.noGhost}>{nf.n}</span>
                <p className={styles.noLead}>{nf.lead}</p>
                <p className={styles.noBody}>{nf.text}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.7, fontStyle: "italic", margin: "32px 0 0", maxWidth: "58ch", color: "var(--color-accent-2-800)" }}>
            If that is you, say so on the application and I will tell you honestly, and point you somewhere better if I know of one.
          </p>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <div className={styles.twoCol} style={{ gridTemplateColumns: "0.85fr 1.15fr", gap: 60, alignItems: "center" }}>
            <figure style={{ margin: 0, borderRadius: "var(--radius-photo)", overflow: "hidden", boxShadow: "var(--shadow-lg)", aspectRatio: "4/4.6", position: "relative" }}>
              <Image src="/images/payal-table.jpeg" alt="Payal Kothari" width={500} height={575} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 25%" }} />
            </figure>
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>Who you would be working with</p>
              <h2 className={styles.h2} style={{ maxWidth: "18ch" }}>Twenty years, one organ.</h2>
              <p className={styles.body} style={{ margin: "26px 0 0" }}>
                I am Payal Kothari — certified gut health nutritionist, NLP master practitioner and author of <em>The Gut and Mind Connection</em>. I have spent my career on one organ, because it turns out to decide how the rest of you feels: your energy, your weight, your hormones, your mood.
              </p>
              <p className={styles.body} style={{ margin: "18px 0 0" }}>In the Reset you work with me. Not an associate, not a plan someone else wrote and I signed.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", marginTop: 30 }}>
                <NavLink href="/about" className="quiz-link">Read the full story</NavLink>
                <NavLink href="/4r-method" className="quiz-link">The 4R method</NavLink>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>People who were where you are</p>
          <h2 className={styles.h2} style={{ maxWidth: "20ch" }}>Six of them. There are another sixteen.</h2>
          <div className={styles.tGrid}>
            {QUOTES.map((q) => (
              <div key={q.who} className={styles.tcard}>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 30, lineHeight: 0.6, color: "var(--pk-blue)", opacity: 0.35 }}>&ldquo;</span>
                <p style={{ fontSize: 15.5, lineHeight: 1.7, margin: 0, flex: 1 }}>{q.quote}</p>
                <p style={{ fontSize: 12.5, letterSpacing: "0.02em", margin: 0, opacity: 0.62, paddingTop: 14, borderTop: "1px solid var(--color-divider)" }}>{q.who}</p>
              </div>
            ))}
          </div>
          <p style={{ margin: "30px 0 0" }}><NavLink href="/#stories" className="quiz-link">Read all 22 →</NavLink></p>
        </section>

        <section id="apply" className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>How applying works</p>
          <h2 className={styles.h2} style={{ maxWidth: "18ch" }}>Four steps, and a real conversation in the middle.</h2>
          <div className={styles.stepGrid}>
            {STEPS.map((s) => (
              <div key={s.n} style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 22, borderTop: "2px solid var(--pk-blue)" }}>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(30px, 3vw, 42px)", lineHeight: 0.9, letterSpacing: "-0.04em", color: "var(--pk-blue)" }}>{s.n}</span>
                <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 19, lineHeight: 1.2, letterSpacing: "-0.015em", margin: 0 }}>{s.title}</p>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, margin: 0, opacity: 0.82 }}>{s.body}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 44, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <a className="btn btn-primary btn-pill" href={MAILTO}>Apply for the next Reset</a>
            <span style={{ fontSize: 13, opacity: 0.65 }}>Takes about four minutes. No payment at this stage.</span>
          </div>
        </section>

        <section id="faq" className={`${styles.wrap} ${styles.sec}`}>
          <p className="text-muted" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)", margin: 0 }}>Questions about the Reset</p>
          <h2 className={styles.h2} style={{ maxWidth: "20ch" }}>Five more, specific to the four weeks.</h2>
          <div style={{ marginTop: 44, maxWidth: "92ch" }}>
            {FAQ_DATA.map(([q, a], i) => {
              const open = openFaq === i;
              return (
                <div key={q}>
                  <button className={styles.faqQ} onClick={() => setOpenFaq((s) => (s === i ? -1 : i))}>
                    <span className={styles.faqQt}>{q}</span>
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 22, color: "var(--pk-blue)", transform: open ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)", display: "inline-block" }}>+</span>
                  </button>
                  <div className={styles.faqA} style={{ maxHeight: open ? 340 : 0, opacity: open ? 1 : 0 }}>
                    <p className={styles.body} style={{ margin: "0 0 26px", maxWidth: "68ch" }}>{a}</p>
                  </div>
                </div>
              );
            })}
            <div style={{ height: 1, background: "var(--color-divider)" }} />
            <p style={{ fontSize: 15, margin: "26px 0 0", opacity: 0.8 }}>The other ten questions are answered <NavLink href="/#faq">on the homepage</NavLink>.</p>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(84px, 9vw, 130px)" }}>
          <div style={{ background: "var(--pk-blue)", borderRadius: "var(--radius-panel)", padding: "clamp(60px, 7vw, 96px) clamp(32px, 5vw, 64px)", textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.72)", margin: 0 }}>Cohort {COHORT}</p>
            <h2 style={{ fontSize: "clamp(30px, 3.6vw, 50px)", lineHeight: 1.1, letterSpacing: "-0.025em", color: "#ffffff", maxWidth: "22ch", margin: "18px auto 18px" }}>
              Your gut has been trying to tell you something.
            </h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: "#ffffff", opacity: 0.86, margin: "0 auto 34px", maxWidth: "46ch" }}>
              Four weeks is long enough to feel a clear difference. It starts with an application I read myself.
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, flexWrap: "wrap" }}>
              <a className="btn btn-pill btn-white" href={MAILTO}>Apply for the next Reset</a>
              <button className="quiz-link quiz-link-white" style={{ fontSize: 13.5 }} onClick={() => setQuizOpen(true)}>Or take the 2-minute gut quiz</button>
            </div>
            <p style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "#ffffff", opacity: 0.72, margin: "30px 0 0" }}>
              Begins {START_DATE} · {PLACES} places · I read every application myself
            </p>
          </div>
        </section>

        <SiteFooter columns={footerColumns} ctaEmail={CTA_EMAIL} />
        <GutQuiz open={quizOpen} onClose={() => setQuizOpen(false)} />
      </div>
    </PageFade>
  );
}
