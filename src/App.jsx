import { useEffect, useRef, useState } from 'react';
import Enquiry from './components/Enquiry.jsx';
import { OutcomeStack, ProductVisual, Benefits, ClicksVisual } from './components/Outcomes.jsx';
import { PUNCHLINE, STEPS, SLIDES, SECTION_SLIDE } from './content.js';
import { LOGIN_URL, SIGNUP_URL } from './config.js';

const Arrow = ({ dir = 'right', size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'right' && <path d="M5 12h14M13 6l6 6-6 6" />}
    {dir === 'left' && <path d="M19 12H5M11 6l-6 6 6 6" />}
  </svg>
);

function Logo() {
  return (
    <span className="logo">
      PULSE
      <svg viewBox="0 0 48 20" aria-hidden="true">
        <path d="M1 11h11l3.5-8 5 15 4.5-11 3 5h19" />
      </svg>
    </span>
  );
}

function useSectionInView(ids) {
  const [current, setCurrent] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.5;
      let found = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top < line && r.bottom > line) found = id;
      }
      setCurrent(found);
      setScrolled(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return [current, scrolled];
}

function useWide() {
  const q = '(min-width: 992px)';
  const [wide, setWide] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${on ? 'is-on' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Full-size photos on the right half (computer) / under the headline (phone). */
function Photos({ forced }) {
  const [auto, setAuto] = useState(0);
  const [manual, setManual] = useState(null);
  const hover = useRef(false);
  useEffect(() => {
    const t = setInterval(() => !hover.current && setAuto((a) => (a + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => setManual(null), [forced]);
  const index = manual ?? forced ?? auto;
  const go = (d) => setManual((index + d + SLIDES.length) % SLIDES.length);

  return (
    <aside className={`photos ${['product', 'clicks'].includes(SLIDES[index].kind) ? 'photos--light' : ''}`} onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)} aria-label="PULSE in pictures">
      {SLIDES.map((s, i) => (
        <figure key={s.key} className={`photo photo--${s.kind} ${i === index ? 'is-on' : ''}`} aria-hidden={i !== index}>
          {s.kind === 'photo' && (
            <>
              <img src={s.img} alt={s.label} style={{ objectPosition: s.pos }} loading={i === 0 ? 'eager' : 'lazy'} />
              <OutcomeStack items={s.outcomes} side={s.side} />
            </>
          )}
          {s.kind === 'product' && (
            <div className="photo__product">
              <ProductVisual active={i === index} />
            </div>
          )}
          {s.kind === 'scale' && (
            <>
              <img src={s.img} alt="Modern office building" style={{ objectPosition: s.pos }} loading="lazy" />
              <OutcomeStack items={s.outcomes} />
              <Benefits items={s.benefits} />
            </>
          )}
          {s.kind === 'clicks' && (
            <div className="photo__clicks">
              <ClicksVisual />
              <OutcomeStack items={s.outcomes} />
            </div>
          )}
          <figcaption className="photo__cap">
            <span>{s.label}</span>
            <p>{s.title}</p>
          </figcaption>
        </figure>
      ))}
      <p className="photos__note">Example results</p>
      <div className="photos__nav">
        <div className="photos__bars">
          {SLIDES.map((s, i) => (
            <button key={s.key} type="button" className={i === index ? 'is-on' : ''} aria-label={`Show ${s.label}`} onClick={() => setManual(i)} />
          ))}
        </div>
        <button type="button" className="photos__arrow" aria-label="Previous photo" onClick={() => go(-1)}>
          <Arrow dir="left" />
        </button>
        <button type="button" className="photos__arrow" aria-label="Next photo" onClick={() => go(1)}>
          <Arrow />
        </button>
      </div>
    </aside>
  );
}

const SECTION_IDS = ['about', 'growth', 'how'];

export default function App() {
  const [section, scrolled] = useSectionInView(SECTION_IDS);
  const wide = useWide();
  const forced = wide && section ? SECTION_SLIDE[section] : null;

  return (
    <>
      <header className={`top ${scrolled ? 'top--scrolled' : ''}`}>
        <a href="#top" aria-label="PULSE home">
          <Logo />
        </a>
        <nav className="top__nav" aria-label="Main">
          <a href="#about">About</a>
          <a href="#how">How it works</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn--dark btn--sm" href={SIGNUP_URL}>
          Get started
        </a>
      </header>

      <main className="left" id="top">
        {/* ================= hero ================= */}
        <section className="hero">
          <div className="hero__inner">
            <p className="kicker">Facebook &amp; Instagram ads for your business</p>
            <h1 className="punch" aria-label="Promote. Upload. List. Sell. Expand.">
              {PUNCHLINE.map((line, li) => (
                <span key={li} className="punch__line">
                  {line.map((w, wi) => (
                    <span key={w} className="punch__word" style={{ '--i': li * 2 + wi }}>
                      <b>{w[0]}</b>
                      {w.slice(1)}.
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <Photos forced={forced} />

            <p className="hero__sub">
              PULSE puts your business on Facebook &amp; Instagram, in front of the right people in your city – at a
              minimal cost.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--dark btn--lg" href={SIGNUP_URL}>
                Start your campaign <Arrow />
              </a>
              <a className="link" href="#how">
                See how it works
              </a>
            </div>
            <ul className="facts">
              <li>
                <strong>2</strong>
                <span>platforms, one ad</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>ads reviewed</span>
              </li>
              <li>
                <strong>Live</strong>
                <span>results synced from Meta</span>
              </li>
            </ul>
          </div>
          <svg className="beat" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 40 H230 l12 -9 l10 9 h14 l14 -34 l18 52 l14 -38 l10 18 h20 l10 -7 l8 7 H600" />
          </svg>
        </section>

        {/* ================= about ================= */}
        <section className="sec" id="about">
          <Reveal>
            <p className="num">01 — About</p>
            <h2 className="h2">
              PULSE is your <span className="accent">digital growth partner.</span>
            </h2>
            <p className="lead">
              A simple platform to run Facebook &amp; Instagram ads – from your phone or laptop. No agency, no
              technical knowledge.
            </p>
          </Reveal>
          <div className="cols cols--3">
            {[
              ['Create an ad in minutes', 'Pick your goal, budget and city, then upload your photo.'],
              ['Checked by experts', 'Our team reviews every ad before it goes live on Meta.'],
              ['See real results', 'Reach, clicks, leads and customers on one simple dashboard.'],
            ].map(([t, d], i) => (
              <Reveal key={t} className="col" delay={80 * (i + 1)}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= growth ================= */}
        <section className="sec sec--grey" id="growth">
          <Reveal>
            <p className="num">02 — Growth</p>
            <h2 className="h2">
              More visibility.
              <br />
              More customers.
              <br />
              <span className="accent">More revenue.</span>
            </h2>
          </Reveal>
          <ol className="rows">
            {[
              ['Get noticed', 'Your ad shows up on Facebook & Instagram for people in your city.'],
              ['Reach the right audience', 'Choose the city, age and platform that fits your customers.'],
              ['Turn clicks into customers', 'People call, message and visit – and you see every number.'],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} className="row" delay={i * 80}>
                <span className="row__n">0{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ================= how it works ================= */}
        <section className="sec" id="how">
          <Reveal>
            <p className="num">03 — How it works</p>
            <h2 className="h2">Five steps. One word.</h2>
          </Reveal>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.word} className="step" delay={i * 70}>
                <span className="step__letter">{s.word[0]}</span>
                <div>
                  <h3>{s.word}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="how-cta">
            <a className="btn btn--dark btn--lg" href={SIGNUP_URL}>
              Create your account <Arrow />
            </a>
            <a className="link" href={LOGIN_URL}>
              Already a customer? Login
            </a>
          </Reveal>
        </section>

        {/* ================= contact ================= */}
        <section className="sec sec--grey" id="contact">
          <Reveal>
            <p className="num">04 — Contact</p>
            <h2 className="h2">Let&rsquo;s grow your business.</h2>
            <p className="lead">Tell us what you sell. We&rsquo;ll get back to you within one working day.</p>
          </Reveal>
          <Reveal className="form-card" delay={80}>
            <Enquiry />
          </Reveal>
          <footer className="foot">
            <Logo />
            <p>© {new Date().getFullYear()} TechAdvance Global Solutions · Facebook and Instagram are trademarks of Meta Platforms, Inc.</p>
          </footer>
        </section>
      </main>

      <a href={SIGNUP_URL} className={`mbar ${scrolled ? 'is-on' : ''}`}>
        Start your campaign <Arrow />
      </a>
    </>
  );
}
