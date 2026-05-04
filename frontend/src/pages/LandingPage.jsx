import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const FEATURES = [
  { id: "intent", label: "Intent Detection", heading: "Know what your customer wants — before they finish talking.", desc: "Real-time intent classification across purchase, demo, pricing, objection, and more. Fires mid-call so your agents can adapt instantly.", stat: "91% accuracy", barWidth: "91%", color: "#f97316" },
  { id: "sentiment", label: "Sentiment Analysis", heading: "Read the room on every single call.", desc: "Positive, neutral, or negative — scored live on every exchange. See how tone shifts across the conversation timeline.", stat: "Live scoring", barWidth: "78%", color: "#3b82f6" },
  { id: "leadscore", label: "Lead Scoring", heading: "Every call ranked 0–100. Automatically.", desc: "Combine intent and sentiment into a single lead score. Your team always knows who to call back first.", stat: "3× conversion", barWidth: "87%", color: "#a855f7" },
  { id: "summary", label: "Call Summaries", heading: "Auto-generated notes after every call.", desc: "No manual logging. No memory gaps. Just clean, structured summaries ready for your CRM the moment the call ends.", stat: "Zero manual work", barWidth: "100%", color: "#22c55e" },
];

const STATS = [
  { val: "284+", label: "Calls analyzed", color: "#f97316" },
  { val: "91%", label: "Intent accuracy", color: "#3b82f6" },
  { val: "3×", label: "Lead conversion", color: "#a855f7" },
  { val: "<200ms", label: "Response latency", color: "#22c55e" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="lp">
      {/* NAV */}
      <nav className={`lp-nav ${scrolled ? "lp-nav--scrolled" : ""}`}>
        <div className="lp-nav__inner">
          <div className="lp-nav__logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="lp-logo-mark">●</span>
            <span className="lp-nav__logo-text">CallAI</span>
          </div>
          <div className="lp-nav__links">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#stats">Results</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="lp-nav__cta">
            <button className="lp-btn lp-btn--ghost" onClick={() => navigate("/login")}>Log in</button>
            <button className="lp-btn lp-btn--dark" onClick={() => navigate("/login")}>Sign up</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-orb lp-orb--coral" />
        <div className="lp-orb lp-orb--purple" />
        <div className="lp-orb lp-orb--teal" />
        <div className="lp-orb lp-orb--amber" />
        <div className="lp-orb lp-orb--blue" />

        <div className="lp-hero__inner">
          <div className="lp-hero__eyebrow">
            <span className="lp-dot lp-dot--green" />
            AI-powered cold calling intelligence
          </div>
          <h1 className="lp-hero__h1">
            Bringing AI<br />to every cold call
          </h1>
          <p className="lp-hero__sub">
            Detect intent, read sentiment, and score leads in real time —<br />every call, automatically.
          </p>
          <div className="lp-hero__btns">
            <button className="lp-btn lp-btn--dark lp-btn--lg" onClick={() => navigate("/login")}>Sign up free</button>
            <button className="lp-btn lp-btn--outline lp-btn--lg" onClick={() => document.getElementById("how").scrollIntoView({ behavior: "smooth" })}>See how it works</button>
          </div>

          {/* SHOWCASE CARD */}
          <div className="lp-showcase">
            <div className="lp-showcase__tabs">
              <button className="lp-tab lp-tab--active"><span className="lp-dot lp-dot--orange" />Intent Detection</button>
              <button className="lp-tab"><span className="lp-dot lp-dot--blue" />Sentiment Analysis</button>
              <button className="lp-tab"><span className="lp-dot lp-dot--purple" />Lead Scoring</button>
            </div>
            <div className="lp-showcase__body">
              <div className="lp-showcase__waveform">
                {Array.from({ length: 44 }).map((_, i) => (
                  <div key={i} className="lp-wave-bar" style={{
                    "--i": i,
                    height: `${14 + Math.sin(i * 0.55) * 16 + (i % 3 === 0 ? 10 : 0)}px`,
                    background: i % 7 === 0 ? "#f97316" : i % 5 === 0 ? "#a855f7" : i % 3 === 0 ? "#3b82f6" : "#d1d5db",
                  }} />
                ))}
              </div>
              <div className="lp-showcase__cards">
                <div className="lp-result-card" style={{ "--card-color": "#f97316", "--card-bg": "#fff7ed" }}>
                  <div className="lp-result-card__label">Intent</div>
                  <div className="lp-result-card__val">Purchase Intent</div>
                  <div className="lp-result-card__conf">confidence 94%</div>
                </div>
                <div className="lp-result-card" style={{ "--card-color": "#3b82f6", "--card-bg": "#eff6ff" }}>
                  <div className="lp-result-card__label">Sentiment</div>
                  <div className="lp-result-card__val">Positive</div>
                  <div className="lp-result-card__conf">score +0.82</div>
                </div>
                <div className="lp-result-card" style={{ "--card-color": "#a855f7", "--card-bg": "#faf5ff" }}>
                  <div className="lp-result-card__label">Lead Score</div>
                  <div className="lp-result-card__val">87 / 100</div>
                  <div className="lp-result-card__conf">hot lead →</div>
                </div>
                <div className="lp-result-card" style={{ "--card-color": "#22c55e", "--card-bg": "#f0fdf4" }}>
                  <div className="lp-result-card__label">Summary</div>
                  <div className="lp-result-card__val">Auto-generated</div>
                  <div className="lp-result-card__conf">ready for CRM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <div className="lp-trusted reveal">
        <span>Trusted by sales teams everywhere</span>
        <div className="lp-trusted__logos">
          {["TechCorp", "SalesForce", "GrowthCo", "LeadGen Inc", "Outbound AI"].map((n) => (
            <span key={n} className="lp-trusted__logo">{n}</span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="lp-features reveal" id="features">
        <div className="lp-section-label">Features</div>
        <h2 className="lp-section-h2">Everything your sales team needs</h2>
        <div className="lp-features__layout">
          <div className="lp-features__nav">
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                className={`lp-feat-tab ${activeFeature === i ? "lp-feat-tab--active" : ""}`}
                onClick={() => setActiveFeature(i)}
              >
                <span className="lp-feat-tab__dot" style={{ background: f.color }} />
                <span className="lp-feat-tab__label">{f.label}</span>
                {activeFeature === i && <span className="lp-feat-tab__arrow">→</span>}
              </button>
            ))}
          </div>
          <div className="lp-features__panel" style={{ "--active-color": FEATURES[activeFeature].color }}>
            <div className="lp-feat-stat" style={{ color: FEATURES[activeFeature].color }}>{FEATURES[activeFeature].stat}</div>
            <h3 className="lp-feat-heading">{FEATURES[activeFeature].heading}</h3>
            <p className="lp-feat-desc">{FEATURES[activeFeature].desc}</p>
            <div className="lp-feat-preview">
              <div className="lp-feat-preview__track">
                <div className="lp-feat-preview__bar" style={{ width: FEATURES[activeFeature].barWidth, background: FEATURES[activeFeature].color }} />
              </div>
              <span style={{ color: FEATURES[activeFeature].color }}>{FEATURES[activeFeature].stat}</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="lp-how reveal" id="how">
        <div className="lp-section-label">How it works</div>
        <h2 className="lp-section-h2">From call to insight in seconds</h2>
        <div className="lp-how__steps">
          {[
            { n: "01", title: "Call comes in", desc: "Your agent takes a call. CallAI listens in real time via your existing setup.", color: "#f97316" },
            { n: "02", title: "AI processes speech", desc: "Intent, sentiment, and tone extracted live — no delay, no manual input.", color: "#3b82f6" },
            { n: "03", title: "Lead scored instantly", desc: "A 0–100 score surfaces immediately. Hot leads flagged for follow-up.", color: "#a855f7" },
            { n: "04", title: "Summary generated", desc: "Call logged with full summary, intent, and sentiment — CRM ready.", color: "#22c55e" },
          ].map((s) => (
            <div key={s.n} className="lp-step">
              <div className="lp-step__badge" style={{ background: s.color + "18", color: s.color, border: `1px solid ${s.color}33` }}>{s.n}</div>
              <div className="lp-step__title">{s.title}</div>
              <div className="lp-step__desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="lp-stats reveal" id="stats">
        {STATS.map((s) => (
          <div key={s.val} className="lp-stat">
            <div className="lp-stat__val" style={{ color: s.color }}>{s.val}</div>
            <div className="lp-stat__label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* PRICING */}
      <section className="lp-pricing reveal" id="pricing">
        <div className="lp-section-label">Pricing</div>
        <h2 className="lp-section-h2">Simple, transparent pricing</h2>
        <div className="lp-pricing__cards">
          {[
            { name: "Starter", price: "$0", desc: "Perfect for testing CallAI on your team.", features: ["100 calls/mo", "Intent detection", "Sentiment analysis", "Basic lead scoring"], cta: "Start free", highlight: false, color: "#22c55e" },
            { name: "Pro", price: "$49", desc: "For sales teams that move fast.", features: ["Unlimited calls", "All AI features", "Call summaries", "CRM export", "Priority support"], cta: "Get started", highlight: true, color: "#a855f7" },
            { name: "Enterprise", price: "Custom", desc: "For large orgs with custom needs.", features: ["Everything in Pro", "Custom integrations", "Dedicated support", "SLA guarantee"], cta: "Contact us", highlight: false, color: "#f97316" },
          ].map((p) => (
            <div key={p.name} className={`lp-price-card ${p.highlight ? "lp-price-card--highlight" : ""}`}>
              <div className="lp-price-card__top">
                <span className="lp-dot" style={{ background: p.color, width: 8, height: 8, flexShrink: 0 }} />
                <span className="lp-price-card__name">{p.name}</span>
              </div>
              <div className="lp-price-card__price">{p.price}<span>{p.price !== "Custom" ? "/mo" : ""}</span></div>
              <div className="lp-price-card__desc">{p.desc}</div>
              <ul className="lp-price-card__features">
                {p.features.map((f) => <li key={f}><span style={{ color: p.color }}>✓</span>{f}</li>)}
              </ul>
              <button className={`lp-btn lp-btn--lg ${p.highlight ? "lp-btn--dark" : "lp-btn--outline"}`} onClick={() => navigate("/login")}>{p.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="lp-cta reveal">
        <div className="lp-cta__orb lp-cta__orb--left" />
        <div className="lp-cta__orb lp-cta__orb--right" />
        <div className="lp-cta__box">
          <h2>Start turning cold calls<br />into closed deals.</h2>
          <div className="lp-cta__row">
            <input type="email" placeholder="Enter your work email" />
            <button className="lp-btn lp-btn--dark lp-btn--lg" onClick={() => navigate("/login")}>Get early access</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer">
        <div className="lp-footer__logo">
          <span className="lp-logo-mark">●</span>
          <span>CallAI</span>
        </div>
        <div className="lp-footer__links">
          <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Docs</a><a href="#">Blog</a>
        </div>
        <div className="lp-footer__copy">© 2026 CallAI. All rights reserved.</div>
      </footer>
    </div>
  );
}