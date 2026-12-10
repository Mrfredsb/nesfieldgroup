import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleArrowOutUpRight,
  Leaf,
  Menu,
  X,
} from "lucide-react";

const ASSETS = {
  hero: "/images/nesfield_group_hero_landscape_621221a9.png",
  heritage: "/images/nesfield_group_logo_heritage_beeb55ef.png",
  monogram: "/images/nesfield_group_monogram_only_be32f147.png",
  garden: "/images/nesfield_group_logo_garden_lion_0b4ee8d3.png",
  symbol: "/images/nesfield_group_symbol_tagline_patiENCE_a6921968.png",
  lionOverlay: "/images/nesfield_group_lion_overlay_d625e32d.png",
};

const navItems = [
  { label: "Our approach", href: "#approach" },
  { label: "The Nesfield influence", href: "#nesfield" },
  { label: "Enquiries", href: "#contact" },
];

const disciplines = [
  {
    number: "01",
    title: "Acquire with intuition",
    copy: "We look beyond the obvious: the lie of the land, the quality of the light, the bones of a place and what it might become.",
  },
  {
    number: "02",
    title: "Restore with restraint",
    copy: "We protect the character that makes a property worth finding, then make the considered interventions that let it live beautifully again.",
  },
  {
    number: "03",
    title: "Shape the setting",
    copy: "From a long walk to a quiet terrace, we design landscapes that give architecture its context and people a sense of peace.",
  },
];

function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`logo-lockup ${compact ? "logo-lockup--compact" : ""}`} href="#top" aria-label="Nesfield Group home">
      <span className="logo-mark">
        <img src={ASSETS.monogram} alt="" />
      </span>
      <span className="logo-type">
        <span>Nesfield</span>
        <small>Group</small>
      </span>
    </a>
  );
}

function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="header-inner">
          <LogoLockup compact />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#contact">
            <span>Talk to us</span>
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>
          <button
            className="mobile-menu-trigger"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                {item.label}
                <ArrowRight size={15} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-media" style={{ backgroundImage: `url(${ASSETS.hero})` }} />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1 id="hero-title">
              A quieter kind
              <br />
              of <em>wealth.</em>
            </h1>
            <p className="hero-intro">
              Nesfield Group acquires, restores and landscapes properties with the instinct to see their future charm.
            </p>
            <a className="text-link text-link--light" href="#approach">
              Discover our approach <ArrowDown size={15} strokeWidth={1.3} />
            </a>
          </div>
          <div className="hero-scroll-hint">
            <span>Scroll to explore</span>
          </div>
        </section>

        <section className="intro-section section-pad" id="approach">
          <div className="section-grid intro-grid">
            <div className="section-kicker">
              <span className="kicker-line" />
              <span>01 / The premise</span>
            </div>
            <div className="intro-copy">
              <h2>
                We find the <em>possibility</em> in a place.
              </h2>
              <p className="lead-copy">
                Some properties only need the chance to breathe again. Others are new creations, chosen for their position, their light, the way the land lies. We bring patience, precision and a deep respect for the life of a place.
              </p>
              <p>
                Nesfield Group is a holding company for properties with enduring character. We take the long view: thoughtful acquisition, careful renovation and landscapes designed to make the ordinary feel quietly extraordinary.
              </p>
              <a className="text-link text-link--dark" href="#nesfield">
                The idea behind the name <ArrowRight size={15} strokeWidth={1.3} />
              </a>
            </div>
          </div>
        </section>

        <section className="discipline-section">
          <div className="discipline-image" style={{ backgroundImage: `url(${ASSETS.heritage})` }}>
            <div className="image-caption">A study in character / Heritage mark</div>
          </div>
          <div className="discipline-panel">
            <div className="section-kicker section-kicker--pale">
              <span className="kicker-line" />
              <span>02 / How we work</span>
            </div>
            <h2>Care is a form of <em>craft.</em></h2>
            <div className="discipline-list">
              {disciplines.map((item) => (
                <article className="discipline-item" key={item.number}>
                  <span className="discipline-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section section-pad">
          <blockquote>
            &quot;The best places have a particular atmosphere - a quality that can be felt before it can be explained.&quot;
          </blockquote>
          <p className="quote-attribution">Our guiding principle</p>
        </section>

        <section className="nesfield-section section-pad" id="nesfield">
          <div className="section-grid nesfield-grid">
            <div className="nesfield-art">
              <img src={ASSETS.symbol} alt="Geometric Nesfield Group symbol" />
            </div>
            <div className="nesfield-copy">
              <div className="section-kicker">
                <span className="kicker-line" />
                <span>03 / The influence</span>
              </div>
              <h2>Named for a <em>way of seeing.</em></h2>
              <p className="lead-copy">
                William Andrews Nesfield (1793–1881) was an English soldier, watercolourist and landscape architect who designed some of the great gardens of the Victorian era.
              </p>
              <p>
                At Kew, he created three great vistas: long, legible lines that turn a garden into an experience of movement, proportion and surprise. He understood that a landscape is not decoration around a building; it is the atmosphere that gives a place its meaning.
              </p>
              <p>
                That conviction is at the heart of Nesfield Group. We look for the line through a property - the view, the rhythm, the moment of stillness - and work patiently to bring it into focus.
              </p>
              <a className="source-link" href="https://en.wikipedia.org/wiki/William_Andrews_Nesfield" target="_blank" rel="noreferrer">
                Read about William Andrews Nesfield <CircleArrowOutUpRight size={15} strokeWidth={1.3} />
              </a>
            </div>
          </div>
        </section>

        <section className="principles-section">
          <div className="principles-inner">
            <div className="section-kicker section-kicker--pale">
              <span className="kicker-line" />
              <span>04 / A long view</span>
            </div>
            <div className="principles-heading">
              <h2>Not everything of value needs to be <em>new.</em></h2>
              <p>We care for the things that grow more beautiful with time.</p>
              <img className="principles-underlay" src={ASSETS.lionOverlay} alt="" aria-hidden="true" />
            </div>
            <div className="principle-cards">
              <div className="principle-card">
                <Leaf size={19} strokeWidth={1.2} />
                <span>Patience</span>
                <p>We let a property reveal what it wants to be.</p>
              </div>
              <div className="principle-card">
                <span className="card-symbol">◌</span>
                <span>Proportion</span>
                <p>We balance architecture, landscape and daily life.</p>
              </div>
              <div className="principle-card">
                <span className="card-symbol">✦</span>
                <span>Presence</span>
                <p>We create spaces that are felt long after they are seen.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-grid contact-grid">
            <div>
              <div className="section-kicker">
                <span className="kicker-line" />
                <span>05 / Begin a conversation</span>
              </div>
              <h2>Tell us about the <em>place.</em></h2>
              <p className="lead-copy">Whether you have found a property with potential or simply want to understand our approach, we would be glad to hear from you.</p>
              <div className="contact-aside">
                <span>Private acquisitions</span>
                <span>Property partnerships</span>
                <span>Landscape-led development</span>
              </div>
            </div>
            <div className="form-card">
              {submitted ? (
                <div className="form-success">
                  <span className="success-icon"><Check size={19} /></span>
                  <h3>Thank you.</h3>
                  <p>Your note is ready for the next conversation. We will be in touch shortly.</p>
                  <button className="text-link text-link--dark" type="button" onClick={() => setSubmitted(false)}>Send another note <ArrowRight size={15} /></button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <label>
                    <span>Your name</span>
                    <input required type="text" name="name" placeholder="Name" />
                  </label>
                  <label>
                    <span>Email address</span>
                    <input required type="email" name="email" placeholder="you@example.com" />
                  </label>
                  <label>
                    <span>Tell us a little more</span>
                    <textarea required name="message" rows={4} placeholder="A property, an idea, a beginning…" />
                  </label>
                  <button className="submit-button" type="submit">
                    Send enquiry <ArrowUpRight size={16} strokeWidth={1.4} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <LogoLockup />
          <p>Properties that live<br />&amp; breathe.</p>
          <a className="footer-backtop" href="#top">Back to top <ArrowUpRight size={15} strokeWidth={1.3} /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nesfield Group</span>
          <span>Acquisition / Restoration / Landscape</span>
          <span>Made for the long view</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
