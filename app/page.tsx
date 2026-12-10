import Link from "next/link";

const services = [
  { number: "01", name: "Home repairs", detail: "Practical help for everyday fixes" },
  { number: "02", name: "Electrical", detail: "Connect with suitable service professionals" },
  { number: "03", name: "Plumbing", detail: "Get help with household plumbing needs" },
  { number: "04", name: "Cleaning", detail: "Find support for home and business spaces" }
];

const steps = [
  "Describe the service you need",
  "Review suitable provider responses",
  "Agree on the price and booking",
  "Track the job through completion"
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="MUNUS home">
          <span className="brand-mark">M</span>
          <span>MUNUS</span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#services">Services</a>
          <a href="#how-it-works">How it works</a>
          <a className="nav-cta" href="#pilot">Pilot updates <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> THE INTELLIGENT SERVICE-DISPATCH NETWORK</p>
          <h1>The right service.<br /><span>The right provider.</span></h1>
          <p className="hero-description">
            MUNUS is being designed to make finding, agreeing with, and coordinating
            trusted service providers simpler.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#how-it-works">Discover how it works <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#services">Explore services</a>
          </div>
          <p className="hero-note">Preparing for carefully managed pilot testing in Zambia and the DRC.</p>
        </div>

        <div className="dispatch-card" aria-label="Illustration of a service request">
          <div className="dispatch-card-top">
            <span className="mini-label">A simpler way to get things done</span>
            <span className="live-pill"><span /> IN DEVELOPMENT</span>
          </div>
          <div className="request-icon" aria-hidden="true">⌂</div>
          <p className="request-label">YOUR SERVICE REQUEST</p>
          <h2>What do you need help with?</h2>
          <div className="request-option"><span className="option-icon">⌁</span><span>Home maintenance</span><span className="option-arrow">↗</span></div>
          <div className="request-option"><span className="option-icon">＋</span><span>Repairs and installations</span><span className="option-arrow">↗</span></div>
          <div className="request-option"><span className="option-icon">✳</span><span>Cleaning and other services</span><span className="option-arrow">↗</span></div>
          <div className="card-foot"><span className="foot-line" /> Thoughtful matching. Clear agreement. Better coordination.</div>
        </div>
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
      </section>

      <section className="trust-strip" aria-label="MUNUS principles">
        <span>BUILT AROUND CLARITY</span><span>HUMAN-AGREED PRICING</span><span>SMARTER COORDINATION</span><span>LOCAL-FIRST DESIGN</span>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">ONE NETWORK. MANY NEEDS.</p><h2>Services that fit<br />real life.</h2></div>
          <p>MUNUS is being built as a multi-category network. Initial testing will focus on selected, lower-risk services before expanding.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.name}</h3>
              <p>{service.detail}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-inner">
          <div><p className="eyebrow eyebrow-light">DESIGNED FOR A BETTER EXPERIENCE</p><h2>From request<br />to resolution.</h2><p className="how-description">A clear process helps customers and providers understand each step before a job is confirmed.</p></div>
          <ol className="steps-list">
            {steps.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="pilot-section" id="pilot">
        <div className="pilot-mark" aria-hidden="true">M</div>
        <div><p className="eyebrow">THE NEXT CHAPTER STARTS HERE</p><h2>Built with local needs in mind.</h2><p>MUNUS is in development. Pilot locations, provider onboarding, and service categories will be announced when they are ready.</p></div>
        <span className="pilot-tag">PILOT PREPARATION</span>
      </section>

      <footer className="site-footer">
        <Link className="brand brand-footer" href="/"><span className="brand-mark">M</span><span>MUNUS</span></Link>
        <p>The right service. The right provider. Coordinated intelligently.</p>
        <span>© {new Date().getFullYear()} MUNUS</span>
      </footer>
    </main>
  );
}
