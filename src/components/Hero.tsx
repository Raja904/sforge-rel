import { SITE_CONFIG } from "@/config/site";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-headline">
      <div className="container-lg">
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          AI agent reliability · Built for production
        </div>

        <h1 className="hero__headline" id="hero-headline">
          Stop guessing why your<br className="hero__br" />
          <em>AI agents are failing.</em>
        </h1>

        <p className="hero__subtext">
          Production AI agents fail across complex chains of LLMs, tools, APIs, and retrieval
          systems. Achal AI is building a way to connect the evidence behind these failures —
          helping engineering teams investigate issues and identify probable root causes faster.
        </p>

        <div className="hero__actions">
          <a
            href={SITE_CONFIG.mvpUrl}
            className="btn-primary"
            id="hero-cta-mvp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Try the Achal AI MVP prototype (opens in a new tab)"
          >
            Try the MVP
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 2h7v7M12 2 6 8" />
              <path d="M10 8v4H2V4h4" />
            </svg>
          </a>
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="btn-ghost" id="hero-cta-talk">
            Talk to us
          </a>
          <a href="#approach" className="btn-ghost" id="hero-cta-approach">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
