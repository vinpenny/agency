import type { Metadata } from "next";
import { CursorSpotlight } from "./cursor-spotlight";
import { NoiseField } from "./noise-field";

const CAL_EMBED_URL = "https://cal.com/thatvincent/30min?embed=true&theme=dark";

export const metadata: Metadata = {
  title: { absolute: "Upclicker — Make AI useful" },
  description:
    "Start getting real results with practical AI systems. Upclicker helps businesses find slow work, improve the process, and use AI where it helps.",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://upclicker.com/#organization",
      name: "Upclicker",
      url: "https://upclicker.com",
    },
    {
      "@type": "WebSite",
      "@id": "https://upclicker.com/#website",
      name: "Upclicker",
      url: "https://upclicker.com",
      publisher: { "@id": "https://upclicker.com/#organization" },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://upclicker.com/#service",
      name: "Upclicker",
      url: "https://upclicker.com",
      description:
        "Find the bottleneck that is costing time. Fix the process behind it. Deploy AI where it earns its keep.",
      areaServed: "Worldwide",
      provider: { "@id": "https://upclicker.com/#organization" },
      serviceType: [
        "AI consulting",
        "AI workflow design",
        "Business process improvement",
      ],
    },
  ],
};

export default function Home() {
  return (
    <main className="site-shell">
      <CursorSpotlight />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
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
          <a className="nav-cta" href="#book">
            Book a call <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Start getting real results
        </div>
        <h1 id="hero-title">
          Most AI in a business is decoration.
          <br />
          <em>Let&apos;s build the kind that removes work.</em>
        </h1>
        <p className="hero-copy">
          Find the bottleneck that&apos;s actually costing you time. Fix the process
          behind it. Deploy AI only where it earns its keep.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#book">
            Book a 30-minute call <span aria-hidden="true">↓</span>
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
        <p className="signal-lead">Bring one real problem.</p>
        <span aria-hidden="true">/</span>
        <p>Fewer bottlenecks</p>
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
              <h3>Find the highest-leverage bottleneck</h3>
              <p>
                Not every slow task is worth fixing. I look for the ones quietly
                costing you the most — time, money, or people.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">02</span>
            <div>
              <h3>Fix the process first</h3>
              <p>
                Most &quot;AI problems&quot; are process problems. We simplify how the
                work actually flows before anything gets automated.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">03</span>
            <div>
              <h3>Deploy AI where it earns its keep</h3>
              <p>
                Agents, knowledge bases, workflows, AI-native tools — whatever
                fits. Nothing gets added just because it&apos;s possible.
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
            <p className="card-kicker">01 /</p>
            <h3>Clarity call</h3>
            <p>
              Talk through one slow task, stuck process, or idea you want to test.
              30 minutes. No prep.
            </p>
          </article>
          <article className="work-card">
            <p className="card-kicker">02 /</p>
            <h3>Workflow sprint</h3>
            <p>
              Map the work, find the leverage point, build something your team
              actually uses.
            </p>
          </article>
          <article className="work-card">
            <p className="card-kicker">03 /</p>
            <h3>Ongoing partner</h3>
            <p>
              I keep finding the next bottleneck and building the system to
              remove it.
            </p>
          </article>
        </div>
      </section>

      <section className="truth-section credibility-section" aria-labelledby="credibility-title">
        <div className="truth-mark" aria-hidden="true">✳</div>
        <div>
          <h2 id="credibility-title">
            Why work with someone who&apos;s actually run the thing
          </h2>
          <p>
            Most AI advice comes from people who&apos;ve never had to run a team,
            hit payroll, or fix a broken process at 11pm. I&apos;ve built and exited
            an agency, built products, run teams, and trained people to use
            systems that actually stuck. AI is the newest tool in that kit — not
            the whole job.
          </p>
        </div>
      </section>

      <section className="truth-section" aria-labelledby="truth-title">
        <div className="truth-mark" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">Starting small</p>
          <h2 id="truth-title">Make it useful first.</h2>
          <p>
            I&apos;m starting with a small number of projects. Each one begins with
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
        <a className="button button-light" href="#book">
          Book a 30-minute call <span aria-hidden="true">↓</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#top" aria-label="Upclicker home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>UPCLICKER</span>
        </a>
        <p>© 2026 YeahWow LLC. All rights reserved.</p>
        <a className="footer-link" href="#book">
          Schedule a call <span aria-hidden="true">↓</span>
        </a>
      </footer>
    </main>
  );
}
