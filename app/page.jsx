"use client";

import { useState } from "react";
import Image from "next/image";
import NavLink from "@/components/NavLink";
import PageFade from "@/components/PageFade";
import { StickyBar, TopNav } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import GutQuiz from "@/components/GutQuiz";
import styles from "./page.module.css";

const CTA_EMAIL = "contact@payalkothari.com";
const MAILTO = `mailto:${CTA_EMAIL}`;

const TESTIMONIALS = [
  ["“I lost 14 kilos in 12 weeks without dieting. Her NLP work did as much as the food did.”", "Sonal Shah, 34 · weight that would not move"],
  ["“I was constantly battling stomach pain and unpredictable flare ups. Within a few weeks of following my plan, my IBS symptoms eased dramatically. I finally feel in control of my life.”", "Karan, 35, Dubai · IBS"],
  ["“As a teenager with PCOS I had hair growth, weight gain, cystic acne, irregular periods and terrible body image. My periods are regular, I lost 14 kilos, and I have confidence in my own skin.”", "Anika, 19 · PCOS"],
  ["“Acid reflux used to ruin my days. After following the 4R protocol, which was a simple lifestyle plan that took out my trigger foods, I have had lasting relief and better digestion.”", "Divya, 33 · acidity and reflux"],
  ["“Years of discomfort and irregularity. Castor oil, which I never knew was such a natural laxative, plus a plan built for me. Regular movements, better absorption. I feel lighter and more energetic every day.”", "Neeru, 47 · constipation"],
  ["“I used to feel bloated after almost every meal. With the reset and some dietary changes I now feel light and comfortable through the day.”", "Aditya, 29 · bloating"],
];

const PRESS_LOGOS = [
  "https://static.wixstatic.com/media/0230cf_35bf270fc920499daac003801e53caee~mv2.png/v1/fit/w_406,h_372,q_90,enc_avif,quality_auto/0230cf_35bf270fc920499daac003801e53caee~mv2.png",
  "https://static.wixstatic.com/media/0230cf_226a62c797974007b95cdcb3abe84c5e~mv2.png/v1/fit/w_480,h_204,q_90,enc_avif,quality_auto/0230cf_226a62c797974007b95cdcb3abe84c5e~mv2.png",
  "https://static.wixstatic.com/media/0230cf_01bee49a16604439af9860a9135eba9c~mv2.png/v1/fit/w_480,h_223,q_90,enc_avif,quality_auto/0230cf_01bee49a16604439af9860a9135eba9c~mv2.png",
  "https://static.wixstatic.com/media/0230cf_81d6f80785204b5a8f63a7a310795f44~mv2.png/v1/fit/w_480,h_355,q_90,enc_avif,quality_auto/0230cf_81d6f80785204b5a8f63a7a310795f44~mv2.png",
  "https://static.wixstatic.com/media/0230cf_bb0c809d940b4beeb2a2013b28343a40~mv2.png/v1/fit/w_480,h_161,q_90,enc_avif,quality_auto/0230cf_bb0c809d940b4beeb2a2013b28343a40~mv2.png",
  "https://static.wixstatic.com/media/0230cf_1febaaa369ce4483b15fa5a7575eed13~mv2.png/v1/fit/w_436,h_263,q_90,enc_avif,quality_auto/0230cf_1febaaa369ce4483b15fa5a7575eed13~mv2.png",
  "https://static.wixstatic.com/media/0230cf_e660d423647144658ce3a6d5beb70255~mv2.png/v1/fit/w_480,h_189,q_90,enc_avif,quality_auto/0230cf_e660d423647144658ce3a6d5beb70255~mv2.png",
  "https://static.wixstatic.com/media/0230cf_dda3e42e6b924f4886a946f9b442ec83~mv2.png/v1/fit/w_480,h_173,q_90,enc_avif,quality_auto/0230cf_dda3e42e6b924f4886a946f9b442ec83~mv2.png",
  "https://static.wixstatic.com/media/0230cf_1d86749ee9414bc6b907f16f44a69c1d~mv2.png/v1/fit/w_480,h_120,q_90,enc_avif,quality_auto/0230cf_1d86749ee9414bc6b907f16f44a69c1d~mv2.png",
  "https://static.wixstatic.com/media/0230cf_46c6251d60174aaa95bcffbd14b256ca~mv2.png/v1/fit/w_480,h_135,q_90,enc_avif,quality_auto/0230cf_46c6251d60174aaa95bcffbd14b256ca~mv2.png",
  "https://static.wixstatic.com/media/0230cf_8b5617329a2245ad90de14b7d1db2227~mv2.png/v1/fit/w_480,h_296,q_90,enc_avif,quality_auto/0230cf_8b5617329a2245ad90de14b7d1db2227~mv2.png",
  "https://static.wixstatic.com/media/0230cf_bb7ba1e771f14675b01572fbca3decfc~mv2.png/v1/fit/w_480,h_187,q_90,enc_avif,quality_auto/0230cf_bb7ba1e771f14675b01572fbca3decfc~mv2.png",
];

const SERVICES = [
  ["1:1 Gut Reset Transformation", "A targeted 12-week program to restore gut health and rebuild lasting well-being."],
  ["Nutritional Consultant for Schools", "Balanced meal plans and programs that build lifelong wellness in students."],
  ["INUEN Nutrition School", "Certification training rooted in bio-individual, gut-first practice."],
  ["Group, Family & Corporate Coaching", "Collective wellness for families, teams and organizations with shared goals."],
  ["Sports Nutrition", "Customized nutrition plans that optimize performance, energy and recovery."],
  ["Workshops & Speaking Events", "Practical, science-backed talks for schools, workplaces and communities."],
];

const STATS = [
  ["20", "years on the record"],
  ["2,000+", "people worked with"],
  ["250+", "published articles"],
  ["1", "book published by Rupa"],
  ["2", "international schools advised"],
  ["4R", "my own method"],
];

const CREDIBILITY = [
  { src: "/images/press-mumbai-mirror.jpeg", alt: "Mumbai Mirror feature: A family's fitness journey", label: "Mumbai Mirror", pos: "50% 50%" },
  { src: "/images/press-on-camera.jpeg", alt: "Payal Kothari in conversation on camera about THE GUT", label: "On camera", pos: "50% 40%" },
  { src: "/images/press-in-the-room.jpeg", alt: "Payal Kothari presenting THE GUT", label: "In the room", pos: "50% 30%" },
];

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 17L17 7M7 7h10v10"></path>
  </svg>
);

export default function HomePage() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  function go(i, d) {
    setDir(d || (i > active ? 1 : -1));
    setActive(i);
  }
  const n = TESTIMONIALS.length;
  const prevTestimonial = () => { setDir(-1); setActive((a) => (a + n - 1) % n); };
  const nextTestimonial = () => { setDir(1); setActive((a) => (a + 1) % n); };

  const footerColumns = [
    { title: "Quick Links", links: [
      { label: "About Payal", href: "/about" },
      { label: "The 4R Method", href: "/4r-method" },
      { label: "The Book", href: "#book" },
      { label: "Contact", href: "/contact" },
    ]},
    { title: "Services", links: [
      { label: "The 4 Week Gut Reset", href: "/4-week-gut-reset" },
      { label: "Nutrition School", href: "#services" },
      { label: "Sports Nutrition", href: "#services" },
      { label: "Corporate Coaching", href: "#services" },
    ]},
  ];

  return (
    <PageFade>
      <div style={{ background: "var(--pk-bg)", color: "var(--color-text)", overflowX: "hidden" }}>
        <StickyBar active="home" ctaLabel="Start your reset" ctaHref="/4-week-gut-reset#apply" />

        <div id="top" className={styles.heroScreen}>
          <TopNav active="home" ctaLabel="Start your reset" ctaHref="/4-week-gut-reset#apply" />

          <section className={styles.heroGrid}>
            <div style={{ minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <span className="tag tag-outline" style={{ whiteSpace: "nowrap", alignSelf: "flex-start" }}>#TheGutNutritionist</span>
              <h1 style={{ fontSize: "clamp(46px, 5vw, 74px)", lineHeight: 1.02, letterSpacing: "-0.025em", margin: "20px 0 6px" }}>Payal Kothari</h1>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(24px, 2.4vw, 33px)", lineHeight: 1.15, letterSpacing: "-0.01em", color: "var(--pk-blue)", margin: "0 0 20px" }}>
                India&rsquo;s Gut Nutritionist.
              </p>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: "50ch", opacity: 0.8, margin: "0 0 14px" }}>
                I have spent my life on one organ, because it turns out to decide how the rest of you feels — your energy, your weight, your hormones, your mood.
              </p>
              <p style={{ fontSize: 17, fontStyle: "italic", lineHeight: 1.45, margin: 0, maxWidth: "30ch" }}>I work on the cause. Not the symptom.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 30, paddingTop: 26, borderTop: "1px solid var(--color-divider)", flexWrap: "wrap" }}>
                <button className="btn btn-primary btn-pill" style={{ border: "none", fontFamily: "var(--font-heading)", fontWeight: 600 }} onClick={() => setQuizOpen(true)}>
                  Take the 2-minute gut quiz
                </button>
                <NavLink href="/about" className="quiz-link">Or read my story</NavLink>
              </div>
            </div>

            <div style={{ position: "relative", minWidth: 0, display: "flex" }}>
              <figure style={{ margin: 0, borderRadius: "var(--radius-photo)", overflow: "hidden", width: "100%", height: "100%", boxShadow: "var(--shadow-lg)", position: "relative" }}>
                <Image src="/images/hero-payal.avif" alt="Payal Kothari" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "50% 0%" }} priority />
              </figure>
              <div style={{ position: "absolute", left: -20, bottom: -20, background: "white", borderRadius: 16, padding: "14px 18px", boxShadow: "var(--shadow-lg)", display: "flex", alignItems: "center", gap: 12, maxWidth: 220 }}>
                <div style={{ width: 38, height: 38, borderRadius: 999, background: "var(--pk-blue)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 14, flex: "none" }}>PK</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Payal Kothari</div>
                  <div style={{ fontSize: 11, opacity: 0.65 }}>Gut Health Nutritionist</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section style={{ maxWidth: 1400, margin: "0 auto", padding: "clamp(56px, 6vw, 92px) 24px 0" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap", paddingBottom: 16, borderBottom: "2px solid var(--pk-blue)" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--pk-blue)" }}>On the record</span>
            <span style={{ fontSize: 14.5, opacity: 0.7 }}>In the press, on screen, and in the hands of people who read it.</span>
          </div>
          <div className={styles.credGrid}>
            {CREDIBILITY.map((c) => (
              <figure key={c.label} className={styles.credCard} style={{ margin: 0, background: "white", borderRadius: "var(--radius-soft)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
                <div style={{ aspectRatio: "4/3", overflow: "hidden", background: "var(--color-neutral-200)", position: "relative" }}>
                  <Image src={c.src} alt={c.alt} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover", objectPosition: c.pos }} />
                </div>
                <figcaption style={{ padding: "18px 20px 20px" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pk-blue)" }}>{c.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="about" style={{ background: "var(--pk-blue)", color: "white", marginTop: 140, padding: "76px 24px" }}>
          <div className={styles.statsGrid} style={{ maxWidth: 1400, margin: "0 auto" }}>
            <div>
              <p style={{ textTransform: "uppercase", fontSize: 11, letterSpacing: "0.14em", opacity: 0.7, margin: "0 0 14px" }}>About Payal</p>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 60, lineHeight: 1 }}>35 years</div>
              <p style={{ fontSize: 14, opacity: 0.82, marginTop: 10, maxWidth: "26ch" }}>spent on one subject, and everything it turns out to touch.</p>
            </div>
            <div>
              <h2 style={{ fontSize: 30, lineHeight: 1.4, color: "white", margin: "0 0 20px", maxWidth: "30ch" }}>
                Long enough to know that almost nothing about the gut is a mystery. It is a sequence, and it can be repeated.
              </h2>
              <a className="btn btn-pill btn-white" href={MAILTO}>Start your reset</a>
            </div>
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.18)", maxWidth: 1400, margin: "52px auto" }} />
          <div className={styles.statBand} style={{ maxWidth: 1400, margin: "0 auto" }}>
            {STATS.map(([num, label]) => (
              <div key={label} className={styles.statChip} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", borderRadius: "var(--radius-soft)", padding: "30px 24px" }}>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 38, lineHeight: 1 }}>{num}</div>
                <p style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.82, margin: "10px 0 0" }}>{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="press" style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 48, flexWrap: "wrap", marginBottom: 72 }}>
            <div style={{ flex: "1 1 460px" }}>
              <span className="tag tag-outline">Featured In &amp; Trusted By</span>
              <h2 style={{ fontSize: 32, margin: "16px 0 0" }}>Leading media, brands and <span style={{ color: "var(--pk-blue)" }}>corporate clients</span></h2>
            </div>
          </div>
          <div className={`${styles.logoGrid} ${styles.logosColor}`}>
            {PRESS_LOGOS.map((src) => (
              <div key={src} className={styles.logoCell}>
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative, unsized third-party logo hotlinks */}
                <img src={src} alt="Press feature" />
              </div>
            ))}
          </div>
        </section>

        <section id="book" className="panel" style={{ background: "var(--color-accent-2-100)", borderRadius: "var(--radius-panel)", maxWidth: 1400, margin: "140px auto 0", padding: "64px 56px", display: "grid", position: "relative", overflow: "hidden" }}>
          <div className={styles.bookGrid} style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 56, alignItems: "center" }}>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <Image src="/images/book-cover.avif" alt="THE GUT, by Payal Kothari" width={400} height={560} style={{ maxWidth: 400, width: "100%", height: "auto", transform: "rotate(-6deg)", filter: "drop-shadow(0 28px 40px rgba(0,0,0,0.22))" }} />
            <div style={{ position: "absolute", top: -10, right: -6, width: 92, height: 92, borderRadius: 999, background: "var(--color-accent-2-700)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, lineHeight: 1.25, transform: "rotate(8deg)", boxShadow: "var(--shadow-md)" }}>Best<br />Seller</div>
          </div>
          <div>
            <span className="tag tag-outline" style={{ color: "var(--color-accent-2-900)", borderColor: "var(--color-accent-2-700)" }}>The Book</span>
            <h2 style={{ fontSize: "clamp(34px, 3.4vw, 46px)", letterSpacing: "-0.02em", margin: "20px 0 4px" }}>THE GUT</h2>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 21, lineHeight: 1.3, margin: "0 0 20px", maxWidth: "28ch", color: "var(--color-accent-2-900)" }}>Story of Our Incredible Second Brain</p>
            <p style={{ fontSize: 15.5, lineHeight: 1.68, maxWidth: "52ch", opacity: 0.85, margin: "0 0 14px" }}>I wrote it because the science of the gut was scattered across a hundred places and none of them was speaking to an Indian kitchen.</p>
            <p style={{ fontSize: 15.5, lineHeight: 1.68, maxWidth: "52ch", opacity: 0.85, margin: "0 0 28px" }}>Inside: the microbiome, the gut-brain axis, what a leaky gut actually is, why fad diets fail, the Seven-Day Gut Reboot, fifty cheat codes and the recipes.</p>
            <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}>
              <a className="btn btn-pill btn-book" href="https://www.amazon.in/s?k=The+Gut+Payal+Kothari" target="_blank" rel="noopener">Buy on Amazon</a>
              <a className="quiz-link" href="https://www.amazon.in/s?k=The+Gut+Payal+Kothari" target="_blank" rel="noopener" style={{ color: "var(--color-accent-2-900)" }}>Or read what is inside</a>
            </div>
            <p className="text-muted" style={{ fontSize: 12.5, margin: "22px 0 0" }}>Rupa Publications, 2021. ISBN 978-93-90547-01-2.</p>
          </div>
          </div>
        </section>

        <section id="story" className={styles.choreSec} style={{ maxWidth: 1400, margin: "0 auto", padding: "160px 0 0" }}>
          <figure className={styles.bioBleed} style={{ margin: "0 0 0 -80px", borderRadius: "0 var(--radius-photo) var(--radius-photo) 0", overflow: "hidden", boxShadow: "var(--shadow-lg)", aspectRatio: "736/1006", position: "relative" }}>
            <Image src="/images/story-portrait.jpg" alt="Payal Kothari" width={280} height={382} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }} />
          </figure>
          <div style={{ maxWidth: 660, margin: "0 auto", textAlign: "center", padding: "0 32px" }}>
            <span className="tag tag-outline" style={{ whiteSpace: "nowrap" }}>My Story</span>
            <h2 style={{ fontSize: 34, lineHeight: 1.18, margin: "22px 0 0", letterSpacing: "-0.01em" }}>
              I did not choose this subject. <em style={{ color: "var(--pk-blue)" }}>It chose me.</em>
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, margin: "22px auto 0", maxWidth: "56ch", opacity: 0.82 }}>
              I had tuberculosis when I was two years old. The antibiotics that saved my life took apart the ecosystem in my digestive tract, and I spent the next fifteen years paying for it. Food intolerances. Throwing up most of what I ate. Being told, over and over, that there was nothing wrong with me.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, margin: "16px auto 0", maxWidth: "56ch", opacity: 0.82 }}>
              Then puberty added twenty-five kilos in three years, and with it anxiety, brain fog and a relationship with sugar I could not control. I was body shamed. I went from a double promotion at school to failing.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.75, margin: "16px auto 0", maxWidth: "56ch", opacity: 0.82 }}>
              At sixteen, I stopped waiting for somebody else to fix it. I took the processed food out, rebuilt my meals around khichdi, fermented rice, vegetable broth and Ayurvedic concoctions, and added yoga and meditation. Five months later I was a different person. In December 2005, I was on the cover of <em>Health</em> magazine.
            </p>
            <p style={{ fontSize: 15.5, fontStyle: "italic", lineHeight: 1.7, margin: "20px auto 0", maxWidth: "52ch" }}>
              Then I went and got qualified properly, because a personal recovery is not a method until you can repeat it on somebody else.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
              <a className="btn btn-primary btn-pill" href={MAILTO}>Read the whole story</a>
            </div>
          </div>
          <figure className={styles.bioBleed} style={{ margin: "0 -80px 0 0", borderRadius: "var(--radius-photo) 0 0 var(--radius-photo)", overflow: "hidden", background: "#ffffff", aspectRatio: "736/1006", position: "relative" }}>
            <Image src="/images/gold-digestive.jpeg" alt="The digestive system, illustrated in gold" width={280} height={382} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </figure>
        </section>

        <section id="method" style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 24px 0" }}>
          <span className="tag tag-outline">The Protocol</span>
          <h2 style={{ fontSize: 34, margin: "16px 0 14px" }}>The 4R method</h2>
          <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.65, maxWidth: "56ch", margin: 0 }}>
            Your gut is an ecosystem. Right now yours is closer to a desert than a rainforest. Four steps, in this order, to change that.
          </p>
          <figure style={{ margin: "32px 0 0", borderRadius: "var(--radius-photo)", overflow: "hidden", boxShadow: "var(--shadow-lg)", background: "var(--color-neutral-200)", height: 380, position: "relative" }}>
            <Image src="/images/method-speaking.jpg" alt="Payal Kothari speaking about the 4R method" width={1400} height={380} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
          </figure>
          <div className={styles.methodGrid}>
            {[
              ["01", "Reduce", "We take out what is irritating the system. Not a blanket elimination diet. The specific triggers that show up in your history, your symptoms and your week."],
              ["02", "Redesign", "Your meals, your timing and the shape of your day get rebuilt around what your gut can handle right now, using food that is already in your kitchen."],
              ["03", "Recharge", "The nutrients you are short of go back in. Food first. Supplements only where food genuinely cannot do the job."],
              ["04", "Repair", "The gut lining gets the time and the materials to rebuild, so what you gain in four weeks is still there in month three."],
            ].map(([n, name, body]) => (
              <div key={n} className={styles.mCard}>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, letterSpacing: "0.1em", color: "var(--pk-blue)", marginBottom: 12 }}>{n}</div>
                <h4 style={{ fontSize: 21, margin: "0 0 10px" }}>{name}</h4>
                <p className="text-muted" style={{ fontSize: 14.5, lineHeight: 1.62, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 15.5, fontStyle: "italic", lineHeight: 1.6, margin: "30px 0 0", maxWidth: "58ch", opacity: 0.82 }}>
            The order matters. You cannot rebuild a lining while the thing damaging it is still on your plate.
          </p>
        </section>

        <section id="services" style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 24px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
            <div>
              <span className="tag tag-outline">What I Offer</span>
              <h2 style={{ fontSize: 32, marginTop: 16 }}>Six ways we can work together</h2>
            </div>
          </div>
          <div className={styles.svcList}>
            {SERVICES.map(([title, body], i) => (
              <div key={title} className={styles.svcRow} style={i === SERVICES.length - 1 ? { borderBottom: "1px solid var(--color-divider)" } : undefined}>
                <div>
                  <h4 style={{ fontSize: 19, margin: "0 0 6px" }}>{title}</h4>
                  <p className="text-muted" style={{ fontSize: 14, margin: 0, maxWidth: "34ch" }}>{body}</p>
                </div>
                <a className={styles.arrowBtn} href={MAILTO} aria-label="Learn more"><ArrowIcon /></a>
              </div>
            ))}
          </div>
        </section>

        <section id="stories" style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 24px 0" }}>
          <div style={{ textAlign: "center", maxWidth: "46ch", margin: "0 auto 40px" }}>
            <span className="tag tag-outline">Results</span>
            <h2 style={{ fontSize: 32, marginTop: 16 }}>Over 2,000 people. Here are six of them.</h2>
          </div>
          <div className={styles.quoteGrid}>
            <div>
              <svg width="30" height="22" viewBox="0 0 32 24" fill="rgba(255,255,255,0.45)" style={{ marginBottom: 16 }}>
                <path d="M0 24V13.6C0 5.9 4.9 1 12.6 0l1 3.9C8.9 5 6.4 7.4 6 11.2h6.6V24H0zm18 0V13.6C18 5.9 22.9 1 30.6 0l1 3.9c-4.7 1.1-7.2 3.5-7.6 7.3h6.6V24H18z"></path>
              </svg>
              <div style={{ position: "relative", minHeight: 250 }}>
                {TESTIMONIALS.map(([quote, who], i) => (
                  <div
                    key={i}
                    className={styles.tSlide}
                    style={{
                      position: "absolute", inset: 0,
                      opacity: active === i ? 1 : 0,
                      transform: active === i ? "translateX(0)" : `translateX(${dir * 20}px)`,
                      pointerEvents: active === i ? "auto" : "none",
                    }}
                  >
                    <p style={{ fontSize: 23, lineHeight: 1.55, margin: "0 0 22px" }}>{quote}</p>
                    <p style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", margin: 0, color: "rgba(255,255,255,0.72)" }}>{who}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  {TESTIMONIALS.map((_, i) => (
                    <button key={i} className={styles.dotBtn} onClick={() => go(i)} style={{ background: active === i ? "#ffffff" : "rgba(255,255,255,0.35)" }} aria-label="Testimonial" />
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className={styles.carouselArrow} onClick={prevTestimonial} aria-label="Previous">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"></path></svg>
                  </button>
                  <button className={styles.carouselArrow} onClick={nextTestimonial} aria-label="Next">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"></path></svg>
                  </button>
                </div>
              </div>
            </div>
            <figure className={styles.quotePhoto} style={{ margin: 0, borderRadius: "var(--radius-photo)", overflow: "hidden", aspectRatio: "4/5", background: "white", boxShadow: "var(--shadow-md)", position: "relative" }}>
              <Image
                src="https://static.wixstatic.com/media/0230cf_a33a0a6316ab4de0986266a6544fcc49~mv2.jpg/v1/crop/x_0,y_70,w_904,h_1140/fill/w_597,h_765,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Payal%20%26%20book.jpg"
                alt="Payal Kothari"
                width={400}
                height={500}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </figure>
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <a className="btn btn-primary btn-pill" href={MAILTO}>Read all 22 client stories</a>
          </div>
        </section>

        <section id="work" style={{ maxWidth: 1400, margin: "0 auto", padding: "140px 24px 0" }}>
          <span className="tag tag-outline">The Work</span>
          <h2 style={{ fontSize: 34, margin: "16px 0 12px" }}>Twenty years on the record, in six places.</h2>
          <div className={styles.workGrid}>
            <div className={styles.wCard} style={{ gridColumn: "span 2", display: "grid", gridTemplateColumns: "0.72fr 1fr", alignItems: "stretch" }}>
              <figure style={{ margin: 0, background: "var(--color-accent-2-100)", overflow: "hidden", minHeight: 260, position: "relative" }}>
                <Image src="/images/work-book.jpeg" alt="Payal Kothari with copies of THE GUT" width={600} height={420} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%" }} />
              </figure>
              <div style={{ padding: "34px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span className={styles.wNum}>01</span>
                <h4 style={{ fontSize: 22, margin: "10px 0 8px" }}>The book</h4>
                <p className="text-muted" style={{ fontSize: 14.5, lineHeight: 1.62, margin: 0, maxWidth: "40ch" }}>THE GUT, published by Rupa Publications. The science, the seven-day reboot, the fifty cheat codes and the recipes.</p>
              </div>
            </div>
            <div className={styles.wCard} style={{ padding: "34px 32px", background: "var(--pk-blue)", color: "white" }}>
              <span className={styles.wNum} style={{ color: "rgba(255,255,255,0.6)" }}>02</span>
              <h4 style={{ fontSize: 22, margin: "10px 0 8px", color: "white" }}>The practice</h4>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 40, lineHeight: 1, margin: "14px 0 10px" }}>2,000+</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.62, margin: 0, opacity: 0.85 }}>people in India, Dubai, Singapore, London and the US. Bloating, acidity, IBS, PCOS, thyroid, weight and everything the gut touches.</p>
            </div>
            <div className={styles.wCard} style={{ padding: "34px 32px" }}>
              <span className={styles.wNum}>03</span>
              <h4 style={{ fontSize: 22, margin: "10px 0 8px" }}>The schools</h4>
              <p className="text-muted" style={{ fontSize: 14.5, lineHeight: 1.62, margin: "0 0 16px" }}>Nutritionist to two international schools. Menus, curriculum, parents and staff.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5, fontWeight: 600, color: "var(--pk-blue)" }}>
                <span>American School of Bombay</span>
                <span>Singapore International School</span>
              </div>
            </div>
            <div className={styles.wCard} style={{ padding: "34px 32px" }}>
              <span className={styles.wNum}>04</span>
              <h4 style={{ fontSize: 22, margin: "10px 0 8px" }}>The products</h4>
              <p className="text-muted" style={{ fontSize: 14.5, lineHeight: 1.62, margin: 0 }}>Gutavatar, an all-natural gut wellness range built from Ayurvedic ingredients, made because the imported alternatives were expensive and thin on evidence.</p>
            </div>
            <div className={styles.wCard} style={{ padding: "34px 32px" }}>
              <span className={styles.wNum}>05</span>
              <h4 style={{ fontSize: 22, margin: "10px 0 8px" }}>The retreat</h4>
              <p className="text-muted" style={{ fontSize: 14.5, lineHeight: 1.62, margin: 0 }}>The GUT Retreat. Days with nothing else to think about, every meal cooked to the protocol.</p>
            </div>
            <div className={`${styles.wCard} ${styles.wWide}`} style={{ gridColumn: "span 3", padding: 0, display: "grid", gridTemplateColumns: "1.25fr 1fr", alignItems: "stretch" }}>
              <figure style={{ margin: 0, overflow: "hidden", minHeight: 300, position: "relative" }}>
                <Image src="/images/work-rooms.jpg" alt="Payal Kothari speaking to a full room" width={800} height={340} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%" }} />
              </figure>
              <div style={{ padding: 40, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span className={styles.wNum}>06</span>
                <h4 style={{ fontSize: 24, margin: "10px 0 10px" }}>The rooms</h4>
                <p className="text-muted" style={{ fontSize: 15, lineHeight: 1.62, margin: "0 0 18px", maxWidth: "40ch" }}>Corporate programmes, workshops and speaking at schools, universities and public forums.</p>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 600, color: "var(--pk-blue)", background: "var(--pk-blue-light)", borderRadius: 999, padding: "8px 16px" }}>21 Day Gut Reset Challenge</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <a className="btn btn-primary btn-pill" href={MAILTO}>Work with me</a>
          </div>
        </section>

        <section id="quiz" style={{ background: "var(--pk-blue)", borderRadius: "var(--radius-panel)", maxWidth: 1400, margin: "140px auto 0", padding: "80px 56px", textAlign: "center" }}>
          <h2 style={{ fontSize: 36, color: "white", maxWidth: "26ch", margin: "0 auto 16px" }}>What is your gut actually telling you?</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, maxWidth: "62ch", margin: "0 auto 30px", color: "white", opacity: 0.85 }}>
            Eight questions, two minutes. You will find out which of the four gut types you are, the most likely reason it is behaving this way, and three things to change this week. Then I will send you the Seven-Day Gut Reboot from the book. All free.
          </p>
          <button className="btn btn-pill btn-white" style={{ border: "none", fontFamily: "var(--font-heading)", fontWeight: 600 }} onClick={() => setQuizOpen(true)}>Start the quiz</button>
          <p style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "white", opacity: 0.75, margin: "26px 0 0" }}>Free · no card · takes two minutes</p>
        </section>

        <SiteFooter columns={footerColumns} ctaEmail={CTA_EMAIL} />
        <GutQuiz open={quizOpen} onClose={() => setQuizOpen(false)} />
      </div>
    </PageFade>
  );
}
