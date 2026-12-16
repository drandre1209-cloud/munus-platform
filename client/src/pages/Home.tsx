import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Circle, Menu, Plus, Send, Sparkles, X } from "lucide-react";

const journeys = [
  { number: "01", title: "Describe the need", body: "Tell MUNUS what needs doing, where it should happen, and what matters most to you.", icon: "request" },
  { number: "02", title: "Meet suitable providers", body: "Relevant providers discover the request and decide whether it fits their skills and availability.", icon: "connect" },
  { number: "03", title: "Compare real offers", body: "Providers submit their proposed prices and approach. You see the options clearly.", icon: "offers" },
  { number: "04", title: "Agree together", body: "Customer and provider communicate, negotiate transparently, and agree before booking.", icon: "agree" },
  { number: "05", title: "Complete the work", body: "The service happens, the customer confirms completion, and both sides build trust over time.", icon: "complete" },
];

const categories = ["Home repairs", "Cleaning", "Moving help", "Personal care", "Creative work", "Business support"];
const faqs = [
  ["What is MUNUS?", "MUNUS is a service-dispatch network being developed to help customers and service providers find each other, compare offers, and agree transparently."],
  ["Who can use it?", "The network is being designed for people looking for help and independent or growing service providers who want to discover relevant requests."],
  ["Is the app available yet?", "Not yet. MUNUS is currently in development. Join the waitlist to hear when the next experience is ready."],
  ["How do customers and providers connect?", "A customer describes a need. Suitable providers can submit offers, then both sides communicate and agree before a booking is confirmed."],
];

function LineArt({ variant = "network" }: { variant?: "network" | "customer" | "provider" }) {
  return (
    <div className={`line-art line-art--${variant}`} aria-hidden="true">
      <div className="line-art__sun" />
      <div className="line-art__arc line-art__arc--one" />
      <div className="line-art__arc line-art__arc--two" />
      <div className="line-art__figure line-art__figure--left"><span /><i /><b /></div>
      <div className="line-art__figure line-art__figure--center"><span /><i /><b /></div>
      <div className="line-art__figure line-art__figure--right"><span /><i /><b /></div>
      <div className="line-art__table"><span /><span /><span /></div>
      <div className="line-art__spark line-art__spark--a">✦</div>
      <div className="line-art__spark line-art__spark--b">·</div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [audience, setAudience] = useState<"customer" | "provider">("customer");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [waitlistState, setWaitlistState] = useState<"idle" | "preview">("idle");

  const submitWaitlist = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setWaitlistState("preview");
  };

  return (
    <main className="marketing-site">
      <header className="marketing-header site-width">
        <a href="#top" className="munus-brand" aria-label="MUNUS home"><img className="munus-brand__mark" src="/assets/munus-mark.webp" alt="" /><span>MUNUS</span></a>
        <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Main navigation">
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#customers" onClick={() => setMenuOpen(false)}>For customers</a>
          <a href="#providers" onClick={() => setMenuOpen(false)}>For providers</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
        </nav>
        <a className="header-cta" href="#waitlist">Join the waitlist <ArrowUpRight size={15} /></a>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero site-width" id="top">
        <div className="hero__copy">
          <p className="eyebrow"><Sparkles size={14} /> The intelligent service-dispatch network</p>
          <h1>The right service.<br /><em>The right provider.</em><br />One smarter network.</h1>
          <p className="hero__intro">MUNUS helps people describe what they need, discover suitable providers, compare real offers, and agree with confidence.</p>
          <div className="hero__actions"><a className="primary-cta" href="#waitlist">Join the waitlist <ArrowUpRight size={18} /></a><a className="secondary-cta" href="#how-it-works">Discover how it works <ArrowDown size={16} /></a></div>
          <p className="hero__note"><span className="status-dot" /> Currently in development for Zambia and the DRC.</p>
        </div>
        <div className="hero__art"><div className="hero__art-label">A network with room for everyone</div><LineArt /><div className="hero__art-caption">Customers, providers, and better agreements — connected in one thoughtful place.</div></div>
      </section>

      <div className="blue-ribbon"><div className="site-width blue-ribbon__inner"><span>Describe</span><i>✳</i><span>Discover</span><i>✳</i><span>Compare</span><i>✳</i><span>Agree</span><i>✳</i><span>Complete</span></div></div>

      <section className="section site-width" id="how-it-works">
        <div className="section-heading"><p className="eyebrow">A clearer path to getting things done</p><h2>From “I need help”<br /><em>to “we agree.”</em></h2><p>Every MUNUS journey is designed around transparency. The platform helps people find each other — the customer and provider decide together.</p></div>
        <div className="journey-layout"><div className="journey-tabs" role="tablist" aria-label="How MUNUS works">{journeys.map((journey, index) => <button className={journeyIndex === index ? "journey-tab journey-tab--active" : "journey-tab"} key={journey.number} type="button" role="tab" aria-selected={journeyIndex === index} onClick={() => setJourneyIndex(index)}><span>{journey.number}</span>{journey.title}<ArrowUpRight size={15} /></button>)}</div><div className="journey-card"><div className="journey-card__number">{journeys[journeyIndex].number} / 05</div><div className="journey-card__art"><div className="request-line" /><Circle className="journey-circle" /><div className="journey-card__icon">{journeyIndex === 0 ? "?" : journeyIndex === 1 ? "↔" : journeyIndex === 2 ? "≋" : journeyIndex === 3 ? "=" : "✓"}</div></div><h3>{journeys[journeyIndex].title}</h3><p>{journeys[journeyIndex].body}</p><span className="demo-label">Interactive demonstration</span></div></div>
      </section>

      <section className="audience-section" id="customers"><div className="site-width audience-grid"><div className="audience-art"><div className="audience-art__tag">For people looking for help</div><LineArt variant="customer" /><div className="audience-art__note">One request can open the right conversation.</div></div><div className="audience-copy"><p className="eyebrow">For customers</p><h2>Help should feel <em>clearer.</em></h2><p>Describe what you need in your own words, see suitable providers, compare offers, and agree on the details without guesswork.</p><ul><li><Check /> Find providers who fit the request</li><li><Check /> Compare proposed prices and approaches</li><li><Check /> Negotiate transparently before booking</li><li><Check /> Coordinate delivery from one place</li></ul><a className="text-arrow" href="#waitlist">Join as a customer <ArrowUpRight size={16} /></a></div></div></section>

      <section className="audience-section audience-section--blue" id="providers"><div className="site-width audience-grid audience-grid--reverse"><div className="audience-art"><div className="audience-art__tag">For people who make things happen</div><LineArt variant="provider" /><div className="audience-art__note">Your work deserves the right request.</div></div><div className="audience-copy"><p className="eyebrow eyebrow--light">For service providers</p><h2>Good work needs <em>good matches.</em></h2><p>Discover relevant service requests, make your offer clearly, communicate your approach, and build your reputation through completed work.</p><ul><li><Check /> Discover requests that fit your skills</li><li><Check /> Share your proposed price and approach</li><li><Check /> Reach agreements with customers directly</li><li><Check /> Build trust through completed work</li></ul><a className="text-arrow text-arrow--light" href="#waitlist">Join as a provider <ArrowUpRight size={16} /></a></div></div></section>

      <section className="section site-width categories-section"><div className="section-heading section-heading--row"><div><p className="eyebrow">A network that can grow with you</p><h2>What will you<br /><em>need next?</em></h2></div><p>MUNUS is being shaped around real everyday needs — from a quick fix at home to the specialist help that keeps a business moving.</p></div><div className="category-grid">{categories.map((category, index) => <a href="#waitlist" className="category-card" key={category}><span>0{index + 1}</span><strong>{category}</strong><ArrowUpRight size={18} /></a>)}</div></section>

      <section className="waitlist-band" id="waitlist"><div className="site-width waitlist-band__inner"><div><p className="eyebrow eyebrow--light">Be early to MUNUS</p><h2>Make room for<br /><em>what’s next.</em></h2><p>Join the waitlist for updates as MUNUS takes shape in Zambia and the DRC.</p></div><form className="waitlist-form" onSubmit={submitWaitlist}><label htmlFor="waitlist-email">Your email address</label><div className="waitlist-form__row"><input id="waitlist-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /><button type="submit">Join the waitlist <Send size={16} /></button></div><p className="waitlist-form__fine">By joining, you agree to receive occasional MUNUS updates. No spam. <a href="#faq">Privacy notice</a>.</p>{waitlistState === "preview" && <p className="waitlist-form__status" role="status"><Check size={15} /> Preview complete — submissions will activate when the waitlist backend is approved.</p>}</form></div></section>

      <section className="section site-width faq-section" id="faq"><div className="section-heading"><p className="eyebrow">Questions, answered honestly</p><h2>Before you <em>join.</em></h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={openFaq === index ? "faq-item faq-item--open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span>{openFaq === index ? <ChevronDown /> : <Plus />}</button>{openFaq === index && <p>{answer}</p>}</div>)}</div></section>

      <footer className="marketing-footer site-width" id="about"><div className="munus-brand"><img className="munus-brand__mark" src="/assets/munus-mark.webp" alt="" /><span>MUNUS</span></div><p>Connecting people. Making life easier.</p><a href="#waitlist">Join the waitlist <ArrowUpRight size={15} /></a></footer>
    </main>
  );
}
