import Image from "next/image";
import NavLink from "@/components/NavLink";
import PageFade from "@/components/PageFade";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import styles from "./about.module.css";

const CTA_EMAIL = "contact@payalkothari.com";
const MAILTO = `mailto:${CTA_EMAIL}?subject=Working%20with%20Payal`;

const FIRST_FOODS = ["Fruit bowls", "Vegetable broth", "Mashed vegetable khichdi", "Fermented rice", "Coconut water", "Ayurvedic jadi butis", "Carrot and apple shots"];

const R_STEPS = [
  { key: "R1", name: "Reduce", href: "#r1", bg: "#dbe6fb", fg: "#15306f", radius: "20px 4px 4px 20px" },
  { key: "R2", name: "Redesign", href: "#r2", bg: "#a9c4f2", fg: "#15306f", radius: "4px" },
  { key: "R3", name: "Recharge", href: "#r3", bg: "#4a7ad8", fg: "#ffffff", radius: "4px" },
  { key: "R4", name: "Repair", href: "#r4", bg: "#2554c7", fg: "#ffffff", radius: "4px 20px 20px 4px" },
];

const NOW_ROLES = [
  ["Schools", "Nutritionist to the American School of Bombay and Singapore International School"],
  ["Founder", "Gutavatar, an all natural gut wellness range"],
  ["Author", "THE GUT, Rupa Publications"],
  ["Writing", "Over 250 published articles in Vogue, GQ, Hindustan Times, Indian Express, The Times of India, Femina, India Today, Livemint, Mumbai Mirror, Deccan Herald and ET Panache"],
  ["Speaking", "Gut wellness and integrative nutrition at schools, universities, corporates and public forums"],
  ["Based in", "Lower Parel, Mumbai. Clients in Dubai, Singapore, London and across India"],
];

const footerColumns = [
  { title: "Quick Links", links: [
    { label: "Home", href: "/" },
    { label: "About Payal", href: "#top" },
    { label: "The 4R Method", href: "/4r-method" },
    { label: "The Book", href: "/#book" },
    { label: "Contact", href: "/contact" },
  ]},
  { title: "Work with me", links: [
    { label: "The 4 Week Gut Reset", href: "/4-week-gut-reset" },
    { label: "What is included", href: "/4-week-gut-reset#included" },
    { label: "How applying works", href: "/4-week-gut-reset#apply" },
    { label: "Contact", href: "/contact" },
  ]},
];

export default function AboutPage() {
  return (
    <PageFade>
      <div id="top" style={{ background: "var(--pk-bg)", color: "var(--color-text)", overflowX: "hidden" }}>
        <SiteHeader active="about" ctaLabel="Work with me" ctaHref="/4-week-gut-reset#apply" maxWidth={1240} />

        <section className={`${styles.wrap} ${styles.heroGrid}`} style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 64, alignItems: "end", paddingTop: "clamp(48px, 6vw, 88px)" }}>
          <div>
            <span className="tag tag-outline">About Payal</span>
            <h1 style={{ fontSize: "clamp(38px, 5vw, 76px)", lineHeight: 1.0, letterSpacing: "-0.032em", margin: "26px 0 0", maxWidth: "17ch" }}>
              I spent fifteen years being told there was nothing wrong with me.
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, opacity: 0.82, margin: "24px 0 0", maxWidth: "48ch" }}>
              Everything I know about the gut, I learned on my own body first — long before it was a profession.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", marginTop: 34 }}>
              <a className="quiz-link" href="#beginning">Start at the beginning ↓</a>
            </div>
          </div>
          <figure style={{ margin: 0, borderRadius: "var(--radius-photo)", overflow: "hidden", boxShadow: "var(--shadow-lg)", aspectRatio: "4/5", position: "relative" }}>
            <Image src="/images/about-hero.jpeg" alt="Payal Kothari" fill sizes="(max-width: 1000px) 100vw, 40vw" style={{ objectFit: "cover", objectPosition: "50% 18%" }} priority />
          </figure>
        </section>

        <section id="beginning" className={styles.wrap} style={{ paddingTop: "clamp(56px, 6vw, 90px)" }}>
          <div className={styles.chap}>
            <div className={styles.chapHead}>
              <div>
                <span className={styles.chapmark}>Chapter one</span>
                <p className={styles.chapCap}>Tuberculosis at two, the antibiotics that saved her life, and the fifteen years that followed.</p>
              </div>
              <span className={styles.chapAge}>02&#8202;—&#8202;16</span>
            </div>
            <div className={styles.chapThin} />
            <div className={styles.chapBody}>
              <div>
                <h2 style={{ fontSize: "clamp(26px, 3.1vw, 40px)", lineHeight: 1.08, letterSpacing: "-0.028em", margin: "0 0 24px", maxWidth: "20ch" }}>
                  I had tuberculosis when I was two.
                </h2>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  The antibiotics that saved my life took apart the ecosystem in my digestive tract, and I spent the next decade and a half paying for that trade.
                </p>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  I was a malnourished child with food intolerances. The sight of food made me cringe. If I managed a quarter of a meal I would usually throw it back up. I was the poster child for low immunity, infections and everything gut related.
                </p>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  Then puberty arrived, and with it a body that had been starved of nutrients and a sudden appetite for sugar. White sugar, sodas, cake, fried snacks.
                </p>
                <p className={styles.story}>
                  I was body shamed. I went from a student on a double promotion to failing at school. I had anxiety, depression, brain fog and a low opinion of myself, and I was hungry all the time.
                </p>
                <p className={styles.kickerLine}>Nobody could tell me what was wrong, because on paper nothing was.</p>
              </div>
              <div className={styles.note}>
                <div className={styles.noteItem}>
                  <span className={styles.noteK}>Thirteen to sixteen</span>
                  <span className={styles.noteBig}>+25 kg</span>
                  <p className={styles.noteT}>Gained in three years, and none of it explained by anything a report could find.</p>
                </div>
                <div className={styles.noteItem}>
                  <span className={styles.noteK}>What the reports said</span>
                  <p className={styles.noteT}>Normal. Every time. Which is how fifteen years pass without an answer.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(72px, 8vw, 112px)" }}>
          <div className={styles.chap}>
            <div className={styles.chapHead}>
              <div>
                <span className={styles.chapmark}>Chapter two</span>
                <p className={styles.chapCap}>The year she stopped waiting for somebody else to find the answer.</p>
              </div>
              <span className={styles.chapAge}>16</span>
            </div>
            <div className={styles.chapThin} />
            <div className={styles.chapBody}>
              <div>
                <h2 style={{ fontSize: "clamp(26px, 3.1vw, 40px)", lineHeight: 1.08, letterSpacing: "-0.028em", margin: "0 0 24px", maxWidth: "18ch" }}>
                  At sixteen I stopped waiting.
                </h2>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  I said no to syrups, syringes and supplements. I took the processed food out entirely: the bread, the cake, the pizza, the deep fried snacks. I rebuilt my meals around home cooked, alkaline, natural food.
                </p>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  Light, but nourished. I added yoga and meditation, because the stress was doing as much damage as the food.
                </p>
                <p className={styles.story}>
                  I had no coach. What I had was a private library, a stack of health magazines and biology textbooks, and a stubbornness that has since turned out to be useful.
                </p>
              </div>
              <div className={styles.note}>
                <div className={styles.noteItem}>
                  <span className={styles.noteK}>What she ate instead</span>
                  <div className={styles.noteList}>
                    {FIRST_FOODS.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(38px, 4vw, 56px)" }}>
          <div className={`${styles.chap} ${styles.plates}`} style={{ gridTemplateColumns: "1.3fr 0.7fr", gap: "clamp(20px, 3vw, 40px)", alignItems: "center" }}>
            <div style={{ background: "var(--pk-blue)", borderRadius: "var(--radius-photo)", padding: "clamp(30px, 3.4vw, 46px)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 26, color: "#ffffff" }}>
              <span className={styles.chapmark} style={{ color: "rgba(255,255,255,0.72)" }}>Five months later</span>
              <div>
                <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(28px, 3.2vw, 44px)", lineHeight: 1.1, letterSpacing: "-0.026em", margin: "0 0 16px" }}>A different person.</p>
                <p style={{ fontSize: 16.5, lineHeight: 1.7, margin: 0, opacity: 0.88, maxWidth: "26ch" }}>In December 2005 I was on the cover of <em>Health</em> magazine.</p>
              </div>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>December 2005</span>
            </div>
            <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              <Image src="/images/health-magazine-cover.jpeg" alt="Payal Kothari on the cover of Health magazine, December 2005" width={600} height={780} style={{ width: "100%", height: "auto", borderRadius: 6, boxShadow: "var(--shadow-lg)" }} />
              <figcaption style={{ fontSize: 12, lineHeight: 1.5, opacity: 0.6 }}>Health &amp; Nutrition, December 2005.</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(72px, 8vw, 112px)" }}>
          <div className={styles.chap}>
            <div className={styles.chapHead}>
              <div>
                <span className={styles.chapmark}>Chapter three</span>
                <p className={styles.chapCap}>New York, John Grinder, and two thousand people since.</p>
              </div>
              <span className={`${styles.chapAge} ${styles.chapAgeW}`}>The work</span>
            </div>
            <div className={styles.chapThin} />
            <div className={styles.chapBody}>
              <div>
                <h2 style={{ fontSize: "clamp(24px, 2.9vw, 38px)", lineHeight: 1.12, letterSpacing: "-0.026em", margin: "0 0 26px", maxWidth: "24ch" }}>
                  A personal recovery is not a method until you can repeat it on somebody else.
                </h2>
                <p className={styles.story} style={{ marginBottom: 24 }}>
                  So I went and got qualified properly. I trained as an integrative nutritionist and gut health coach at the Institute for Integrative Nutrition in New York. I qualified as a Master Practitioner of Neuro Linguistic Programming under John Grinder, who co-created the field, because I had learned on myself that what you eat and why you eat it are two different problems and only one of them is about food.
                </p>
                <p className={styles.story}>
                  I built the 4R method out of what actually moved the needle: Reduce, Redesign, Recharge, Repair — in that order, because the order is the part everybody gets wrong.
                </p>
                <div className={styles.track}>
                  {R_STEPS.map((r) => (
                    <NavLink
                      key={r.key}
                      href={`/4r-method${r.href}`}
                      style={{ textDecoration: "none", background: r.bg, color: r.fg, borderRadius: r.radius, padding: "18px 16px", display: "flex", flexDirection: "column", gap: 6, minHeight: 104, justifyContent: "space-between" }}
                    >
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", opacity: 0.8 }}>{r.key}</span>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 18, letterSpacing: "-0.02em" }}>{r.name}</span>
                    </NavLink>
                  ))}
                </div>
                <p style={{ fontSize: 15, margin: "18px 0 0" }}><NavLink href="/4r-method">Read the method in full →</NavLink></p>
              </div>
              <div className={styles.note}>
                <div className={styles.noteItem}>
                  <span className={styles.noteK}>Since qualifying</span>
                  <span className={styles.noteBig}>2,000+</span>
                  <p className={styles.noteT}>People worked with — the evidence base the method was built on.</p>
                </div>
                <div className={styles.noteItem}>
                  <span className={styles.noteK}>Qualifications</span>
                  <div className={styles.noteList}>
                    <span>Institute for Integrative Nutrition, New York</span>
                    <span>NLP Master Practitioner, under John Grinder</span>
                    <span>ACSM and K11 certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(72px, 8vw, 112px)" }}>
          <div className={styles.chap}>
            <div className={styles.chapHead} style={{ borderBottomColor: "var(--color-accent-2)" }}>
              <div>
                <span className={styles.chapmark} style={{ color: "var(--color-accent-2-700)" }}>Chapter four</span>
                <p className={styles.chapCap}>Written in the lockdown, published by Rupa in 2021.</p>
              </div>
              <span className={`${styles.chapAge} ${styles.chapAgeW}`} style={{ color: "var(--color-accent-2-700)" }}>The book</span>
            </div>
            <div className={styles.chapThin} style={{ background: "var(--color-accent-2)" }} />
            <div className={styles.bookGrid} style={{ background: "var(--color-accent-2-100)", borderRadius: "var(--radius-panel)", padding: "clamp(34px, 4.4vw, 60px)", gridTemplateColumns: "0.8fr 1.2fr", gap: "clamp(30px, 4vw, 58px)", alignItems: "center", marginTop: "clamp(32px, 3.6vw, 48px)" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Image src="/images/book-launch.jpeg" alt="Payal Kothari holding THE GUT" width={340} height={453} style={{ width: "100%", maxWidth: 340, aspectRatio: "3/4", objectFit: "cover", objectPosition: "50% 30%", borderRadius: "var(--radius-photo)", boxShadow: "var(--shadow-lg)" }} />
              </div>
              <div>
                <h2 style={{ fontSize: "clamp(24px, 2.9vw, 38px)", lineHeight: 1.1, letterSpacing: "-0.026em", margin: "0 0 22px", maxWidth: "20ch" }}>I wrote THE GUT during the lockdown.</h2>
                <p className={styles.story} style={{ marginBottom: 20 }}>I wrote it because the science of the gut was scattered across a hundred places and none of them were speaking to an Indian kitchen.</p>
                <p className={styles.story}>It covers the microbiome, the gut brain axis, leaky gut, immunity, fad diets and why they fail, the Seven-Day Gut Reboot, fifty cheat codes and the recipes.</p>
              </div>
            </div>
            <div className={styles.chapBody} style={{ marginTop: "clamp(30px, 3.4vw, 44px)" }}>
              <div>
                <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(20px, 2.2vw, 29px)", lineHeight: 1.3, letterSpacing: "-0.018em", margin: "0 0 18px", maxWidth: "26ch", color: "var(--color-accent-2-800)" }}>
                  The most common criticism of the book is that it does not carry citations. That criticism is fair.
                </p>
                <p className={styles.story} style={{ marginBottom: 18 }}>
                  It is the reason this website has a science page where every claim is referenced and where the strength of the evidence is stated plainly — including in the places where the evidence is thinner than people in my field usually admit.
                </p>
                <a className="quiz-link" href="#">Go to the science page →</a>
              </div>
              <div className={styles.note}>
                <div className={styles.noteItem} style={{ borderLeftColor: "var(--color-accent-2-200)" }}>
                  <span className={styles.noteK} style={{ color: "var(--color-accent-2-700)" }}>On the record</span>
                  <p className={styles.noteT}>Rupa Publications, 2021. ISBN 978-93-90547-01-2.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(72px, 8vw, 112px)" }}>
          <div className={styles.chap}>
            <div className={styles.chapHead}>
              <div>
                <span className={styles.chapmark}>Chapter five</span>
                <p className={styles.chapCap}>Lower Parel, Mumbai — with clients in four other cities.</p>
              </div>
              <span className={`${styles.chapAge} ${styles.chapAgeW}`}>Now</span>
            </div>
            <div className={styles.chapThin} />
            <div style={{ marginTop: "clamp(32px, 3.6vw, 50px)" }}>
              {NOW_ROLES.map(([kind, text]) => (
                <div key={kind} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: "10px 32px", padding: "22px 0", borderTop: "1px solid var(--color-divider)", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pk-blue)" }}>{kind}</span>
                  <span style={{ fontSize: 16.5, lineHeight: 1.65 }}>{text}</span>
                </div>
              ))}
              <div style={{ height: 1, background: "var(--color-divider)" }} />
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ paddingTop: "clamp(80px, 9vw, 130px)" }}>
          <div className={styles.chap} style={{ background: "var(--pk-blue)", borderRadius: "var(--radius-panel)", padding: "clamp(48px, 6vw, 80px) clamp(32px, 5vw, 64px)", color: "#ffffff" }}>
            <span className={styles.chapmark} style={{ color: "rgba(255,255,255,0.72)" }}>What I believe</span>
            <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(28px, 3.8vw, 54px)", lineHeight: 1.14, letterSpacing: "-0.028em", margin: "22px 0 0", maxWidth: "20ch" }}>
              Given half a chance, your body will heal itself.
            </p>
            <div className={styles.twoCol} style={{ gap: "clamp(28px, 4vw, 64px)", marginTop: 44, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.28)" }}>
              <p style={{ fontSize: 17, lineHeight: 1.8, margin: 0, opacity: 0.92 }}>My job is to give it that half chance and then get out of the way.</p>
              <p style={{ fontSize: 17, lineHeight: 1.8, margin: 0, opacity: 0.92 }}>
                Food is not the whole story. Your relationships, your work, how you move and what you believe about yourself feed you as much as what is on your plate. I call those primary foods, and I have never once fixed a gut without looking at them.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 14, marginTop: 48 }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(26px, 3.4vw, 46px)", lineHeight: 1.15, letterSpacing: "-0.026em", margin: 0 }}>Your diet failed. You did not.</p>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(20px, 2.4vw, 32px)", lineHeight: 1.25, letterSpacing: "-0.02em", margin: 0, opacity: 0.8, maxWidth: "26ch" }}>
                And nobody gets to tell you that you are fine when you know you are not.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.wrap} style={{ padding: "clamp(80px, 9vw, 130px) 24px clamp(30px, 4vw, 60px)" }}>
          <div className={`${styles.chap} ${styles.twoCol}`} style={{ gridTemplateColumns: "170px 1fr", gap: "0 52px" }}>
            <div><span className={styles.chapmark}>Next</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
              <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "clamp(22px, 2.4vw, 32px)", lineHeight: 1.3, letterSpacing: "-0.02em", margin: 0, maxWidth: "24ch" }}>
                That gap — between a normal report and a body that clearly is not fine — became my work.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", paddingTop: 8 }}>
                <NavLink href="/4-week-gut-reset" className="btn btn-primary btn-pill">The 4 Week Gut Reset</NavLink>
                <NavLink href="/4r-method" className="quiz-link">Read the 4R method</NavLink>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter maxWidth={1240} columns={footerColumns} ctaEmail={CTA_EMAIL} topMargin={40} />
      </div>
    </PageFade>
  );
}
