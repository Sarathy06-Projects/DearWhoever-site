"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=88",
  woods:
    "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85",
  coast:
    "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=2000&q=85",
  person:
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=85",
  end:
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2400&q=88"
};
const destinationUrl = "https://dearwhoever.vercel.app/";

const appear = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

function Reveal({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={appear}
      initial={reducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? "↗" : "↓"}
    </span>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  return (
    <motion.header
      className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <a className="wordmark" href="#top" aria-label="DearWhoever home">
        dear<span>whoever</span><i>®</i>
      </a>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "nav-links nav-links--open" : "nav-links"}>
        <a href="#story" onClick={() => setMenuOpen(false)}>The idea</a>
        <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
        <a className="nav-cta" href={destinationUrl} onClick={() => setMenuOpen(false)}>
          Leave a message <Arrow diagonal />
        </a>
      </nav>
    </motion.header>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 0.75], [0, 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <motion.div className="hero-image" style={reducedMotion ? undefined : { scale: imageScale }}>
        <Image
          src={photos.hero}
          alt="A quiet alpine lake, reflecting the first light of morning"
          fill
          priority
          sizes="100vw"
          className="cover-image"
        />
      </motion.div>
      <div className="hero-shade" />
      <Navigation />
      <motion.div
        className="hero-copy"
        style={reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <p className="eyebrow hero-eyebrow">A little piece of you. Somewhere in the world.</p>
        <h1>The world is full<br />of things<br className="hero-mobile-break" />{" "}left unsaid.</h1>
        <p className="hero-description">
          What if you could leave a little piece of yourself somewhere in the
          world — and let a stranger find it?
        </p>
        <div className="hero-actions">
          <a className="button button--light" href={destinationUrl}>
            Leave something behind <Arrow diagonal />
          </a>
          <a className="text-link text-link--light" href="#story">
            Discover the idea <Arrow />
          </a>
        </div>
      </motion.div>
      <div className="hero-note" aria-hidden="true">
        <span>for whoever finds this</span>
        <span className="hero-note-mark">♡</span>
      </div>
      <div className="hero-postmark" aria-hidden="true">
        <span>DEAR WHOEVER</span>
        <b>✳</b>
        <i>FOUND IN THE WILD</i>
      </div>
      <div className="hero-index"><span>01</span><span className="index-line" /><span>09</span></div>
      <p className="hero-bottom-note">Somewhere, something is waiting.</p>
    </section>
  );
}

function WhatIf() {
  return (
    <section className="what-if" id="story">
      <div className="what-if-copy">
        <Reveal>
          <p className="eyebrow eyebrow--muted">01 — A LITTLE THOUGHT</p>
          <h2>What if your words<br />could find someone<br /><em>you&apos;ve never met?</em></h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="body-copy body-copy--muted">
            Not because you know their name. Not because the algorithm brought
            you together. Just because, one day, you were both in the same place.
          </p>
        </Reveal>
      </div>
      <Reveal className="note-photo-wrap">
        <div className="note-photo">
          <Image
            src={photos.woods}
            alt="Soft sunlight falling across a quiet forest path"
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
            className="cover-image"
          />
          <div className="photo-caption">A thought, left to find its way.</div>
          <div className="handwritten-note handwritten-note--photo">
            <span>Dear whoever,</span>
            <span>you are not as</span>
            <span>alone as you think.</span>
            <span className="note-signature">— someone, somewhere</span>
          </div>
        </div>
      </Reveal>
      <span className="section-ghost" aria-hidden="true">what if</span>
    </section>
  );
}

function Somewhere() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"]
  });
  const noteY = useTransform(scrollYProgress, [0.1, 0.72], [90, -15]);
  const noteRotate = useTransform(scrollYProgress, [0.1, 0.72], [-8, -3]);

  return (
    <section className="somewhere">
      <div className="somewhere-heading">
        <Reveal>
          <p className="eyebrow">02 — LEAVE IT SOMEWHERE</p>
          <h2>Not in an inbox.<br />Not on a screen.<br /><em>Somewhere real.</em></h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="body-copy">
            A quiet corner. Your favorite park. A place that means something to
            you. That&apos;s where your little message waits.
          </p>
        </Reveal>
      </div>
      <div className="place-scene" ref={sceneRef}>
        <Image
          src={photos.coast}
          alt="A winding path through a peaceful coastal landscape"
          fill
          sizes="100vw"
          className="cover-image"
        />
        <div className="place-shade" />
        <div className="place-caption"><span>36° 57&apos; 12.4&quot; N</span><span>somewhere by the sea</span></div>
        <div className="location-pin"><span className="pin-dot" /><span className="pin-ring" /></div>
        <svg className="place-thread" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <path d="M740 175 C670 220 680 315 560 330 C450 345 420 288 337 319" />
        </svg>
        <motion.div
          className="floating-letter"
          style={reducedMotion ? undefined : { y: noteY, rotate: noteRotate }}
        >
          <span className="letter-topline">a note for a stranger</span>
          <p>Take the long way home today.</p>
          <span className="letter-heart">with care, ♡</span>
        </motion.div>
        <div className="place-coordinate" aria-hidden="true">A SMALL THING<br />IN A BIG WORLD</div>
      </div>
    </section>
  );
}

function Discovery() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const noteY = useTransform(scrollYProgress, [0.2, 0.8], [55, -10]);
  const noteRotate = useTransform(scrollYProgress, [0.2, 0.8], [4, 0]);
  const noteOpacity = useTransform(scrollYProgress, [0.25, 0.48], [0.35, 1]);

  return (
    <section className="discovery" ref={sectionRef}>
      <div className="discovery-image">
        <Image
          src={photos.person}
          alt="The golden quiet of a day coming to a close"
          fill
          sizes="100vw"
          className="cover-image"
        />
        <div className="discovery-shade" />
      </div>
      <div className="discovery-content">
        <Reveal>
          <p className="eyebrow eyebrow--light">03 — THE DISCOVERY</p>
          <h2>And then, one<br />day… <em>someone<br />finds it.</em></h2>
        </Reveal>
        <motion.div
          className="discovery-letter"
          style={reducedMotion ? undefined : { y: noteY, rotate: noteRotate, opacity: noteOpacity }}
        >
          <span className="letter-topline">dear whoever</span>
          <p>Hey, stranger. If you&apos;re reading this, I hope today gives you a reason to smile.</p>
          <span className="letter-heart">— a friend you haven&apos;t met</span>
          <span className="letter-stamp">DW<br />♡</span>
        </motion.div>
        <Reveal className="discovery-footnote" delay={0.2}>
          <span className="small-rule" />
          <p>A few words. A real place.<br />A moment that belongs to you both.</p>
        </Reveal>
      </div>
      <span className="discovery-number">03 / 03</span>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Write something",
    text: "Anything from a memory to a little encouragement.",
    tag: "A few words, just yours",
    className: "step--write"
  },
  {
    number: "02",
    title: "Leave it somewhere",
    text: "Choose a real place for your words to live.",
    tag: "Somewhere that matters",
    className: "step--place"
  },
  {
    number: "03",
    title: "Let it be found",
    text: "Someone visits that place. And your words become part of their day.",
    tag: "A stranger, a small connection",
    className: "step--found"
  }
];

function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="how-heading">
        <Reveal>
          <p className="eyebrow">A SIMPLE LITTLE RITUAL</p>
          <h2>Three little steps.<br /><em>One unexpected connection.</em></h2>
        </Reveal>
        <p className="how-side-note">No following. No feed.<br />Just a place and a feeling.</p>
      </div>
      <div className="steps">
        {steps.map((step, index) => (
          <Reveal className={`step ${step.className}`} delay={index * 0.1} key={step.number}>
            <div className="step-visual">
              <span className="step-number">{step.number}</span>
              {index === 0 && (
                <div className="step-paper step-paper--writing">
                  <span className="step-script">Dear you,</span>
                  <span className="paper-line" /><span className="paper-line paper-line--short" />
                  <span className="paper-line" /><span className="step-doodle">♡</span>
                </div>
              )}
              {index === 1 && (
                <div className="map-fragment">
                  <span className="map-contour map-contour--one" />
                  <span className="map-contour map-contour--two" />
                  <span className="map-contour map-contour--three" />
                  <span className="map-path" />
                  <span className="map-marker"><i /></span>
                  <span className="map-label">your somewhere</span>
                </div>
              )}
              {index === 2 && (
                <div className="step-found-photo">
                  <Image src={photos.woods} alt="" fill sizes="(max-width: 760px) 80vw, 30vw" className="cover-image" />
                  <span className="found-note">oh. this was meant for me.</span>
                </div>
              )}
            </div>
            <div className="step-copy">
              <span className="step-tag">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="steps-connector" aria-hidden="true"><span /><span /></div>
    </section>
  );
}

const messages = [
  { text: "You don't have to have it all figured out.", tone: "message--butter", sign: "a reminder" },
  { text: "I miss the person I was here with.", tone: "message--rose", sign: "still thinking of you" },
  { text: "For whoever needs this: you're doing better than you think.", tone: "message--white", sign: "a stranger, probably" },
  { text: "This place changed my life. I hope it changes yours, too.", tone: "message--moss", sign: "left here, with love" },
  { text: "Somewhere, someone is rooting for you.", tone: "message--lavender", sign: "always" }
];

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery-heading">
        <Reveal>
          <p className="eyebrow">LITTLE THINGS, LEFT BEHIND</p>
          <h2>Little things.<br /><em>Big feelings.</em></h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="body-copy">
            There are a thousand ways to say, “I see you.” Here are a few.
          </p>
        </Reveal>
      </div>
      <div className="message-field">
        <span className="gallery-scribble" aria-hidden="true">found & kept</span>
        {messages.map((message, index) => (
          <Reveal
            className={`message ${message.tone} message--${index + 1}`}
            delay={index * 0.07}
            key={message.text}
          >
            <span className="message-corner">✳</span>
            <span className="message-clip" aria-hidden="true" />
            <p>{message.text}</p>
            <span className="message-sign">{message.sign}</span>
            <span className="message-index">0{index + 1}</span>
          </Reveal>
        ))}
        <span className="gallery-annotation" aria-hidden="true">
          little notes,<br />big places
          <svg viewBox="0 0 96 40" fill="none">
            <path d="M3 8c25 1 43 7 59 17 10 6 18 7 29 6M81 22l10 9-13 3" />
          </svg>
        </span>
      </div>
      <p className="gallery-footnote">Every message starts with a person.<br />Every find starts with a place.</p>
    </section>
  );
}

function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.7, 0.25]);

  return (
    <section className="manifesto" ref={ref}>
      <motion.div className="manifesto-glow" style={reducedMotion ? undefined : { opacity: glow }} />
      <div className="manifesto-content">
        <Reveal>
          <p className="eyebrow eyebrow--light">A SMALLER KIND OF INTERNET</p>
          <h2>Maybe the world<br />doesn&apos;t need<br />more <em>content.</em></h2>
        </Reveal>
        <Reveal className="manifesto-second" delay={0.14}>
          <span className="pause-mark">—</span>
          <h2>Maybe it needs<br />a little more<br /><em>connection.</em></h2>
        </Reveal>
        <Reveal className="manifesto-caption" delay={0.2}>
          <p>
            We pass thousands of people every day without ever knowing what
            they&apos;re carrying. DearWhoever is a reminder that we&apos;re all
            human, and sometimes a few words can change everything.
          </p>
          <span>— a note to ourselves, too</span>
        </Reveal>
      </div>
      <span className="manifesto-watermark" aria-hidden="true">DW</span>
    </section>
  );
}

function Finale() {
  return (
    <section className="finale" id="begin">
      <Image
        src={photos.end}
        alt="A sunlit path disappearing toward a warm, open horizon"
        fill
        sizes="100vw"
        className="cover-image"
      />
      <div className="finale-shade" />
      <div className="finale-note" aria-hidden="true">for whoever comes next ♡</div>
      <Reveal className="finale-copy">
        <p className="eyebrow eyebrow--light">YOUR SOMEWHERE IS OUT THERE</p>
        <h2>Leave a little<br />something for<br /><em>someone.</em></h2>
        <p>You might never know who finds it.<br />That&apos;s the beautiful part.</p>
        <a className="button button--light" href={destinationUrl}>
          Find your somewhere <Arrow diagonal />
        </a>
      </Reveal>
      <footer className="footer">
        <a className="wordmark wordmark--footer" href="#top">dear<span>whoever</span><i>®</i></a>
        <p>A little piece of you. Somewhere in the world.</p>
        <span>Made for the ones we haven&apos;t met. © 2025</span>
      </footer>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatIf />
      <Somewhere />
      <Discovery />
      <HowItWorks />
      <Gallery />
      <Manifesto />
      <Finale />
    </main>
  );
}
