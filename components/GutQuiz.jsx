"use client";

import { useState } from "react";
import NavLink from "./NavLink";
import styles from "./GutQuiz.module.css";

const QUESTIONS = [
  ["Which one bothers you most?", "Symptom", [
    ["a", "Bloating, gas, or reacting to foods I used to be fine with"],
    ["b", "Burning, acidity, reflux, or a sour taste"],
    ["c", "Constipation, sluggishness, or weight that will not move"],
    ["d", "Skin, hair, periods, mood, or energy that swings"],
  ]],
  ["When did it start?", "History", [
    ["a", "After a course of antibiotics, or after an illness"],
    ["b", "After a stressful period at work or at home"],
    ["d", "After a pregnancy, or around a change in my cycle"],
    ["c", "I cannot remember. It has been years."],
  ]],
  ["What happens after you eat?", "Digestion", [
    ["a", "Fine for an hour, then bloated and heavy"],
    ["b", "Burning or discomfort almost immediately"],
    ["c", "Nothing much. Things just sit there"],
    ["d", "It depends entirely on the week of my cycle"],
  ]],
  ["How often do you pass a comfortable, complete stool?", "Rhythm", [
    ["a", "Every day, but urgent or loose more often than not"],
    ["b", "Every day, but with discomfort"],
    ["c", "Every second or third day, or with effort"],
    ["d", "It changes week to week"],
  ]],
  ["Where does your energy go?", "Energy", [
    ["a", "I am fine until I eat, then I want to lie down"],
    ["b", "I wake up tired regardless of how long I slept"],
    ["c", "I crash between three and five in the afternoon"],
    ["d", "Some weeks I am fine, some weeks I am not"],
  ]],
  ["How do you sleep?", "Sleep", [
    ["a", "I sleep, but I wake up bloated"],
    ["b", "I struggle to sleep flat, or I wake with a burning feeling"],
    ["c", "I sleep heavily and wake up unrefreshed"],
    ["d", "It varies with my cycle"],
  ]],
  ["Which of these apply to you?", "Select all", [
    ["b", "I take, or have taken, an antacid regularly"],
    ["a", "More than two courses of antibiotics in the last three years"],
    ["d", "Diagnosed with PCOS, a thyroid condition, or in perimenopause"],
    ["b", "Under sustained stress and have been for a while"],
    ["c", "I skip meals, or eat at very irregular times"],
    ["x", "None of these"],
  ]],
  ["What have you already tried?", "So far", [
    ["a", "Cutting out gluten, dairy, or both"],
    ["b", "Antacids and acid blockers"],
    ["c", "Eating less, or a calorie-based diet"],
    ["d", "A hormonal treatment, or being told to lose weight and come back"],
    ["x", "Nothing structured yet"],
  ]],
];

const TYPES = {
  a: ["The Fermenter", "Food is sitting and fermenting rather than being digested — which is why the bloating arrives an hour after the meal and not during it.", [
    "Stop grazing. Leave four clear hours between meals so the gut can finish one before it starts the next.",
    "Take the raw salad out for a week and eat those vegetables cooked instead.",
    "Chew until the mouthful has no texture left. It is unglamorous and it works.",
  ]],
  b: ["The Burner", "Your lining is irritated and your stomach acid is in the wrong place at the wrong time — which is very rarely solved by suppressing it further.", [
    "Eat your last meal three hours before you lie down, without exception.",
    "Drop coffee on an empty stomach for a week and see what changes.",
    "Cold, plain, unsweetened curd or coconut water at the point of burning, not an antacid.",
  ]],
  c: ["The Sluggish Gut", "Motility has slowed and everything downstream of it — weight, energy, skin, clarity — is waiting on the same fix.", [
    "A litre of water before noon. Most sluggish guts are simply dry.",
    "Walk for fifteen minutes after your largest meal of the day.",
    "Add one cooked, fibre-heavy vegetable to your dinner every night this week.",
  ]],
  d: ["The Hormonal Gut", "Your digestion is tracking your cycle, which means the gut and your hormones are talking to each other — and the gut is the easier one to change first.", [
    "Track symptoms against your cycle for one month. The pattern is the diagnosis.",
    "Eat within an hour of waking. Skipping breakfast costs hormonal guts the most.",
    "Protect sleep in the week before your period harder than you protect your diet.",
  ]],
};

const CheckIcon = ({ stroke = "#ffffff" }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5l5.2 5.2L20 7"></path>
  </svg>
);

export default function GutQuiz({ open, onClose }) {
  const [screen, setScreen] = useState(0);
  const [answers, setAnswers] = useState({});
  const [multi, setMulti] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setScreen(0);
      setAnswers({});
      setMulti({});
      setSent(false);
    }
  }

  if (!open) return null;

  const qi = screen - 1;
  const onQuestion = screen >= 1 && screen <= 8;
  const q = onQuestion ? QUESTIONS[qi] : null;
  const isMulti = qi === 6;

  const tally = { a: 0, b: 0, c: 0, d: 0 };
  Object.keys(answers).forEach((k) => {
    const v = String(answers[k]).split("|")[0];
    if (tally[v] !== undefined) tally[v] += Number(k) === 0 ? 2 : 1;
  });
  Object.keys(multi).forEach((k) => {
    if (multi[k]) {
      const v = QUESTIONS[6][2][Number(k)][0];
      if (tally[v] !== undefined) tally[v] += 1;
    }
  });
  const key = ["a", "b", "c", "d"].reduce((best, k) => (tally[k] > tally[best] ? k : best), "a");
  const T = TYPES[key];

  function pick(code, i) {
    if (isMulti) {
      setMulti((m) => {
        const next = { ...m };
        if (code === "x") {
          Object.keys(next).forEach((k) => { next[k] = false; });
          next[i] = !m[i];
        } else {
          next[i] = !m[i];
          const noneIdx = q[2].findIndex((o) => o[0] === "x");
          if (noneIdx >= 0) next[noneIdx] = false;
        }
        return next;
      });
    } else {
      setAnswers((a) => ({ ...a, [qi]: code + "|" + i }));
    }
  }

  const answeredHere = isMulti ? Object.keys(multi).some((k) => multi[k]) : !!answers[qi];
  const sendDisabled = !(name && email && email.indexOf("@") > 0);

  function close() {
    if (onClose) onClose();
  }

  const doneNote = sent
    ? "The full breakdown and the Seven-Day Gut Reboot are on their way to " + email + "."
    : "That is the short version. The full breakdown and the Seven-Day Gut Reboot come by email if you change your mind.";

  return (
    <div className={styles.back} onClick={close}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <button className={styles.x} onClick={close} aria-label="Close the quiz">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18"></path>
          </svg>
        </button>

        {screen === 0 && (
          <div>
            <div style={{ background: "#2554c7", color: "#ffffff", padding: "clamp(34px, 4.6vw, 56px) clamp(30px, 4.6vw, 56px) clamp(30px, 4vw, 44px)", borderRadius: "28px 28px 0 0" }}>
              <p className={styles.eyebrow} style={{ color: "rgba(255,255,255,0.72)" }}>Gut quiz</p>
              <h2 className={styles.h} style={{ fontSize: "clamp(30px, 4vw, 48px)", marginTop: 18, maxWidth: "22ch" }}>
                What is your gut actually telling you?
              </h2>
            </div>
            <div className={styles.pad}>
              <p style={{ fontSize: 17, lineHeight: 1.75, margin: 0, maxWidth: "56ch", opacity: 0.86 }}>
                Eight questions. Two minutes. You will find out which of the four gut types you are, the most likely reason it is behaving this way, and three things to change this week.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap", marginTop: 32 }}>
                <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => setScreen(1)}>Start the quiz</button>
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "#2554c7" }}>Free · no card</span>
              </div>
              <p className={styles.fine} style={{ marginTop: 26, maxWidth: "58ch" }}>
                Written by Payal Kothari, author of THE GUT and nutritionist to the American School of Bombay.
              </p>
            </div>
          </div>
        )}

        {onQuestion && (
          <div className={styles.pad}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14, paddingRight: 56, flexWrap: "wrap" }}>
              <p className={styles.eyebrow}>Question {screen} of 8</p>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.45 }}>
                · {q[1]}
              </span>
            </div>
            <div className={styles.progress}><div style={{ width: Math.round((screen / 8) * 100) + "%" }} /></div>
            <h2 className={styles.h} style={{ fontSize: "clamp(25px, 3.1vw, 38px)", margin: "28px 0 26px", maxWidth: "26ch" }}>{q[0]}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {q[2].map(([code, text], i) => {
                const on = isMulti ? !!multi[i] : answers[qi] === code + "|" + i;
                return (
                  <button
                    key={i}
                    className={`${styles.opt} ${isMulti ? styles.sq : ""} ${on ? styles.on : ""}`}
                    onClick={() => pick(code, i)}
                  >
                    <span className={styles.mark}><CheckIcon /></span>
                    <span>{text}</span>
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap", marginTop: 32 }}>
              <button className={styles.ghost} onClick={() => setScreen(Math.max(0, screen - 1))}>
                {screen === 1 ? "Back to the start" : "Back"}
              </button>
              <button className={`${styles.btn} ${styles.btnPrimary}`} disabled={!answeredHere} onClick={() => setScreen(screen + 1)}>
                {screen === 8 ? "See my result" : "Next"} <span style={{ fontSize: 16, lineHeight: 1 }}>→</span>
              </button>
            </div>
          </div>
        )}

        {screen === 9 && (
          <div>
            <div style={{ background: "#2554c7", color: "#ffffff", padding: "clamp(34px, 4.6vw, 52px) clamp(30px, 4.6vw, 56px)", borderRadius: "28px 28px 0 0" }}>
              <p className={styles.eyebrow} style={{ color: "rgba(255,255,255,0.72)" }}>Your result is ready</p>
              <h2 className={styles.h} style={{ fontSize: "clamp(30px, 4vw, 48px)", marginTop: 16 }}>You are {T[0]}.</h2>
              <p style={{ fontSize: 16.5, lineHeight: 1.7, margin: "16px 0 0", maxWidth: "48ch", opacity: 0.9 }}>{T[1]}</p>
            </div>
            <div className={styles.pad}>
              <p style={{ fontSize: 16.5, lineHeight: 1.7, margin: "0 0 26px", maxWidth: "52ch" }}>
                Tell me where to send the full breakdown, plus the Seven-Day Gut Reboot from my book.
              </p>
              <div className={styles.nameRow}>
                <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className={styles.lab}>First name</span>
                  <input className={styles.inp} type="text" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span className={styles.lab}>Email</span>
                  <input className={styles.inp} type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", marginTop: 26 }}>
                <button className={`${styles.btn} ${styles.btnPrimary}`} disabled={sendDisabled} onClick={() => { setSent(true); setScreen(10); }}>
                  Send me my result
                </button>
                <button className={styles.ghost} onClick={() => { setSent(false); setScreen(10); }}>Just show me the result</button>
              </div>
              <p className={styles.fine} style={{ marginTop: 24, maxWidth: "54ch" }}>
                One email a week after that. No fads, no fear. Unsubscribe whenever you like.
              </p>
            </div>
          </div>
        )}

        {screen === 10 && (
          <div className={styles.pad}>
            <p className={styles.eyebrow}>Your gut type</p>
            <h2 className={styles.h} style={{ fontSize: "clamp(30px, 4vw, 48px)", margin: "16px 0 0" }}>{T[0]}</h2>
            <p style={{ fontSize: 17, lineHeight: 1.75, margin: "20px 0 0", maxWidth: "54ch", opacity: 0.86 }}>{T[1]}</p>
            <p className={styles.lab} style={{ display: "block", margin: "34px 0 16px" }}>Three things to change this week</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {T[2].map((text, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "baseline", background: "#eaf0fd", borderRadius: 14, padding: "16px 20px" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 13, color: "#2554c7", flex: "none" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span style={{ fontSize: 15.5, lineHeight: 1.6 }}>{text}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, margin: "26px 0 0", maxWidth: "52ch", opacity: 0.8 }}>{doneNote}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", marginTop: 30 }}>
              <NavLink href="/4-week-gut-reset#apply" className={`${styles.btn} ${styles.btnPrimary}`} onClick={close}>
                See the 4 Week Gut Reset
              </NavLink>
              <button className={styles.ghost} onClick={close}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
