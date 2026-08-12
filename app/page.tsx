import type { Metadata } from "next";
import { NoiseField } from "./noise-field";

const CAL_URL = "https://cal.com/thatvincent/30min";
const CAL_EMBED_URL = "https://cal.com/thatvincent/30min?embed=true&theme=dark";

export const metadata: Metadata = {
  title: { absolute: "Upclicker — Practical AI consulting" },
  description:
    "Upclicker helps small teams find useful, human-sized ways to use AI in the work they already do.",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Upclicker",
  url: "https://upclicker.com",
  description:
    "Practical AI consulting for small teams: find the friction, shape the workflow, and make useful tools stick.",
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
            Book a conversation <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Practical AI consulting for small teams
        </div>
        <h1 id="hero-title">
          Make your business
          <br />
          <em>lighter.</em>
        </h1>
        <p className="hero-copy">
          I help people find the work that feels heavier than it should — then
          make the next step clearer, calmer, and more useful with AI.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={CAL_URL} target="_blank" rel="noreferrer">
            Start with a conversation <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#approach">
            See how I work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-note">
          <span className="status-dot" aria-hidden="true" />
          One useful conversation. No big pitch.
        </p>
      </section>

      <section className="signal-strip" aria-label="Upclicker focus">
        <p>Less noise</p>
        <span aria-hidden="true">/</span>
        <p>Better systems</p>
        <span aria-hidden="true">/</span>
        <p>More room to think</p>
      </section>

      <section className="section approach-section" id="approach" aria-labelledby="approach-title">
        <div className="section-intro">
          <p className="eyebrow">A simple working rhythm</p>
          <h2 id="approach-title">
            Start with the work.
            <br />
            Not the tool.
          </h2>
        </div>

        <div className="approach-list">
          <article className="approach-item">
            <span className="item-index">01</span>
            <div>
              <h3>See the friction</h3>
              <p>
                We look at the real process: where time disappears, where
                people repeat themselves, and where the handoffs get messy.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">02</span>
            <div>
              <h3>Make the next step obvious</h3>
              <p>
                We name the result worth pursuing and document the parts that
                should stay human, simple, and under control.
              </p>
            </div>
          </article>
          <article className="approach-item">
            <span className="item-index">03</span>
            <div>
              <h3>Build only what earns its keep</h3>
              <p>
                If AI helps, we use it. If a clearer process is enough, we do
                that instead. The goal is useful work, not more software.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="section work-section" id="ways-to-work" aria-labelledby="work-title">
        <div className="section-intro">
          <p className="eyebrow">Ways to begin</p>
          <h2 id="work-title">
            Bring one real problem.
            <br />
            We will start there.
          </h2>
        </div>

        <div className="work-grid">
          <article className="work-card work-card-featured">
            <p className="card-kicker">01 / Find the opportunity</p>
            <h3>Clarity session</h3>
            <p>
              A focused conversation about one workflow, one bottleneck, or
              one idea you want to make real.
            </p>
            <span className="card-note">A calm first step</span>
          </article>
          <article className="work-card">
            <p className="card-kicker">02 / Shape the system</p>
            <h3>Workflow sprint</h3>
            <p>
              Map the current process, choose a small experiment, and build a
              version your team can actually use.
            </p>
            <span className="card-note">Small, specific, measurable</span>
          </article>
          <article className="work-card">
            <p className="card-kicker">03 / Make it stick</p>
            <h3>Ongoing partner</h3>
            <p>
              Keep improving the system, the habits, and the judgement around
              it as your business changes.
            </p>
            <span className="card-note">Less tool-chasing</span>
          </article>
        </div>
      </section>

      <section className="truth-section" aria-labelledby="truth-title">
        <div className="truth-mark" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">Early days, by design</p>
          <h2 id="truth-title">No invented proof. Just useful work.</h2>
          <p>
            This site is a place to begin the conversation — not a wall of
            made-up case studies. I am starting with a small number of people,
            listening closely, and building from what is genuinely useful.
          </p>
        </div>
      </section>

      <section className="booking-section" id="book" aria-labelledby="booking-title">
        <div className="booking-intro">
          <p className="eyebrow">Book a conversation</p>
          <h2 id="booking-title">Choose a time that works.</h2>
          <p>
            A 30-minute conversation is enough to find one useful place to
            begin. No preparation or polished brief required.
          </p>
        </div>
        <div className="booking-frame">
          <iframe
            src={CAL_EMBED_URL}
            title="Schedule a 30 minute conversation with Upclicker"
            loading="lazy"
          />
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <p className="eyebrow">Ready when you are</p>
        <h2 id="closing-title">Let&apos;s find one thing to make lighter.</h2>
        <a className="button button-light" href={CAL_URL} target="_blank" rel="noreferrer">
          Book a conversation <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#top" aria-label="Upclicker home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>UPCLICKER</span>
        </a>
        <p>Practical AI for the work behind the work.</p>
        <a className="footer-link" href={CAL_URL} target="_blank" rel="noreferrer">
          Cal.com <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  );
}
