import Image from "next/image";

export default function HomePage() {
  return (
    <div className="site-wrap">
      <header className="hero section-blue">
        <div className="container">
          <nav className="nav">
            <a href="#" className="logo-wrap" aria-label="Homepage">
              <span className="logo-dot" />
              <span className="logo-text">Your Logo</span>
            </a>
            <ul className="nav-links">
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#workflow">How It Works</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#testimonials">Testimonials</a>
              </li>
            </ul>
            <a href="#contact-cta" className="btn btn-outline">
              Book a Call
            </a>
          </nav>

          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                Hire Your Dedicated
                <br />
                Digital Marketing Team
                <br />
                in 72 Hours
              </h1>
              <p>
                Scale your business with a performance-driven team powered by AI,
                automation and data-backed strategy at a fraction of in-house
                cost.
              </p>
              <div className="cta-row">
                <a href="#pricing" className="btn btn-green">
                  Start 3-Day Free Trial
                </a>
                <a href="#contact-cta" className="btn btn-dark">
                  Book a Free Strategy Call
                </a>
              </div>
            </div>
            <div className="hero-media">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="A dedicated digital marketing team collaborating"
                width={1000}
                height={650}
                priority
              />
            </div>
          </div>
        </div>
        <div className="wave wave-bottom light" />
      </header>

      <main>
        <section id="services" className="section section-light">
          <div className="container">
            <h2>Your Dedicated Marketing Team Without Hiring Hassles</h2>
            <p className="lead">
              We provide a full-time remote marketing team that works exclusively
              on your business, aligned with your growth goals.
            </p>

            <div className="card-grid">
              <article className="feature-card">
                <h3>Paid Ads Management</h3>
                <ul>
                  <li>Facebook and Google Ads</li>
                  <li>YouTube Ads</li>
                  <li>Conversion tracking and funnel optimization</li>
                </ul>
              </article>
              <article className="feature-card">
                <h3>Creative and Design</h3>
                <ul>
                  <li>High converting ad creatives</li>
                  <li>Landing pages and CRO optimization</li>
                  <li>Brand-first visual storytelling</li>
                </ul>
              </article>
              <article className="feature-card">
                <h3>Content and Strategy</h3>
                <ul>
                  <li>Ad copywriting and hooks</li>
                  <li>Customer journey planning</li>
                  <li>Email and retargeting workflows</li>
                </ul>
              </article>
            </div>
            <p className="sub-note">
              You stop burning budget on guesswork and scale with predictable
              growth.
            </p>
          </div>
        </section>

        <section id="pricing" className="section section-blue pricing">
          <div className="wave wave-top light" />
          <div className="container">
            <h2 id="workflow">How It Works</h2>
            <p className="lead lead-light">Simple and transparent pricing</p>

            <div className="price-grid">
              <article className="price-card">
                <h3>Starter Plan</h3>
                <p className="price">
                  <span>$999</span> / month
                </p>
                <ul>
                  <li>1 marketing specialist</li>
                  <li>Basic campaigns</li>
                </ul>
                <a href="#contact-cta" className="btn btn-green">
                  Start Free Trial
                </a>
              </article>

              <article className="price-card featured">
                <span className="tag">Best Value</span>
                <h3>Growth Plan</h3>
                <p className="price">
                  <span>$2,500</span> / month
                </p>
                <ul>
                  <li>Ads expert, designer, strategist</li>
                  <li>Complete funnel execution</li>
                </ul>
                <a href="#contact-cta" className="btn btn-green">
                  Start Free Trial
                </a>
              </article>

              <article className="price-card">
                <h3>Scale Plan</h3>
                <p className="price">
                  <span>$5,000</span> / month
                </p>
                <ul>
                  <li>Full dedicated team</li>
                  <li>Weekly growth roadmap</li>
                </ul>
                <a href="#contact-cta" className="btn btn-green">
                  Start Free Trial
                </a>
              </article>
            </div>
          </div>
          <div className="wave wave-bottom light" />
        </section>

        <section className="section section-blue risk">
          <div className="wave wave-top light" />
          <div className="container center">
            <h2>Try Us Risk-Free</h2>
            <p className="lead lead-light">
              Start with a 5-day free trial. No contracts. No long-term
              commitment.
            </p>
            <a href="#contact-cta" className="btn btn-orange">
              Start My Free Trial
            </a>
          </div>
          <div className="wave wave-bottom pale" />
        </section>

        <section id="testimonials" className="section section-pale testimonials">
          <div className="container">
            <div className="quote-row">
              <article>"Scaled our leads 3X in 60 days"</article>
              <article>"Better than hiring an in-house team"</article>
              <article>"Finally found a reliable marketing partner"</article>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact-cta" className="section section-blue footer-cta">
        <div className="wave wave-top pale" />
        <div className="container center">
          <h2>Ready to Scale Your Business with a Dedicated Marketing Team?</h2>
          <div className="cta-row">
            <a href="#pricing" className="btn btn-green">
              Start 3-Day Free Trial
            </a>
            <a href="#contact-cta" className="btn btn-dark">
              Book a Free Strategy Call
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
