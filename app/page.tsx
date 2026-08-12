import type { Metadata } from "next";
import { NoiseField } from "./noise-field";

const CAL_URL = "https://cal.com/thatvincent/30min";
const CAL_EMBED_URL = "https://cal.com/thatvincent/30min?embed=true&theme=dark";

export const metadata: Metadata = {
  title: { absolute: "Upclicker — Practical AI consulting" },
  description:
    "Upclicker helps businesses improve the work that slows them down with practical AI systems.",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Upclicker",
  url: "https://upclicker.com",
  description:
    "Practical AI consulting for businesses: find what slows work down, improve the process, and use AI where it helps.",
  areaServed: "Worldwide",
  serviceType: [
    "AI consulting",
    "AI workflow design",
    "Business process improvement",
  ],
  sameAs: ["https://upclicker.com"],
};

export default function Home() {
  return (
    <main className="site-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="hero-field" aria-hidden="true">
        <NoiseField />
        <div className="field-vignette" />
        <div className="field-grid" />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Upclicker home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>UPCLICKER</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#approach">Approach</a>
          <a href="#ways-to-work">Ways to work</a>
          <a className="nav-cta" href={CAL_URL} target="_blank" rel="noreferrer">
            Book a call <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Practical AI consulting
        </div>
        <h1 id="hero-title">
          Make AI <em>useful</em>
          <br />
          in your business.
        </h1>
        <p className="hero-copy">
          Find the work that takes too long. Improve the process. Use AI where
          it helps.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={CAL_URL} target="_blank" rel="noreferrer">
            Book a 30-minute call <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#approach">
            How it works <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-note">
          <span className="status-dot" aria-hidden="true" />
          Bring one real problem.
        </p>
      </section>

      <section className="signal-strip" aria-label="Upclicker focus">
        <p>Less busywork</p>
        <span aria-hidden="true">/</span>
        <p>Clearer systems</p>
        <span aria-hidden="true">/</span>
        <p>More time for what matters</p>
      </section>

      <section className="section approach-section" id="approach" aria-labelledby="approach-title">
        <div className="section-intro">
          <p className="eyebrow">How I work</p>
          <h2 id="approach-title">
            Start with the problem.
            <br />
            Not the tool.
          </h2>
        </div>

        <div className="approach-list">
          <article className="approach-item">
            <span className="item-index">01</span>
            <div>
              <h3>Find what slows you down</h3>
              <p>
                Look at the tasks that take too long, repeat too often, or
                fall between people.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">02</span>
            <div>
              <h3>Set a clear goal</h3>
              <p>
                Choose one result that matters. Keep people in control of the
                work and the decisions.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">03</span>
            <div>
              <h3>Build what helps</h3>
              <p>
                Improve the process first. Then use AI only where it saves time
                or makes the work better.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="section work-section" id="ways-to-work" aria-labelledby="work-title">
        <div className="section-intro">
          <p className="eyebrow">Ways to work together</p>
          <h2 id="work-title">
            Start with one problem.
            <br />
            Build from there.
          </h2>
        </div>

        <div className="work-grid">
          <article className="work-card work-card-featured">
            <p className="card-kicker">01 / Understand the problem</p>
            <h3>Clarity call</h3>
            <p>
              Talk through one slow task, stuck process, or idea you want to
              test.
            </p>
            <span className="card-note">30 minutes. No prep.</span>
          </article>
          <article className="work-card">
            <p className="card-kicker">02 / Improve the process</p>
            <h3>Workflow sprint</h3>
            <p>
              Map the work. Test a better way. Build something your team can
              use.
            </p>
            <span className="card-note">Clear scope. Real output.</span>
          </article>
          <article className="work-card">
            <p className="card-kicker">03 / Keep improving</p>
            <h3>Ongoing partner</h3>
            <p>
              Keep improving the systems and habits as your business changes.
            </p>
            <span className="card-note">Advice, builds, and training.</span>
          </article>
        </div>
      </section>

      <section className="truth-section" aria-labelledby="truth-title">
        <div className="truth-mark" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">Starting small</p>
          <h2 id="truth-title">Make it useful first.</h2>
          <p>
            I am starting with a small number of projects. Each one begins with
            a real problem and ends with a system that should help.
          </p>
        </div>
      </section>

      <section className="booking-section" id="book" aria-labelledby="booking-title">
        <div className="booking-intro">
          <p className="eyebrow">Book a call</p>
          <h2 id="booking-title">Bring one real problem.</h2>
          <p>
            In 30 minutes, we can look at what is getting in the way and where
            AI may help. No prep needed.
          </p>
        </div>
        <div className="booking-frame">
          <iframe
            src={CAL_EMBED_URL}
            title="Book a 30-minute call with Upclicker"
            loading="lazy"
          />
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <p className="eyebrow">Ready when you are</p>
        <h2 id="closing-title">Ready to make one thing easier?</h2>
        <a className="button button-light" href={CAL_URL} target="_blank" rel="noreferrer">
          Book a 30-minute call <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#top" aria-label="Upclicker home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>UPCLICKER</span>
        </a>
        <p>Practical AI for real business work.</p>
        <a className="footer-link" href={CAL_URL} target="_blank" rel="noreferrer">
          Cal.com <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  );
}
