import content from './content.js'
import './App.css'
import Waitlist from './components/Waitlist.jsx'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.brand.name}>
            <span className="brand-mark" aria-hidden="true">
              ㅁ
            </span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="main-nav" aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#launch">
            {content.navigation.cta}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {content.hero.cta}
              <span aria-hidden="true">↓</span>
            </a>
            <div className="hero-note">
              <span className="note-icon" aria-hidden="true">
                ✓
              </span>
              <span>{content.hero.note}</span>
            </div>
          </div>

          <div
            className="hero-art"
            role="img"
            aria-label={content.hero.visual.label}
          >
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="floating-tag tag-top">{content.hero.visual.topTag}</div>
            <div className="product-card">
              <div className="product-card-top">
                <span className="product-card-label">
                  {content.hero.visual.cardLabel}
                </span>
                <span className="product-card-mark" aria-hidden="true">
                  +
                </span>
              </div>
              <div className="package-illustration" aria-hidden="true">
                <span className="package-cap" />
                <span className="package-body">
                  <span className="package-stripe" />
                  <span className="package-dot" />
                </span>
              </div>
              <div className="product-card-bottom">
                <span>{content.hero.visual.cardBottom}</span>
                <span className="mini-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>
            <div className="floating-tag tag-bottom">
              <span className="tag-check" aria-hidden="true">
                ✓
              </span>
              {content.hero.visual.bottomTag}
            </div>
            <span className="art-sparkle sparkle-one" aria-hidden="true">
              ✳
            </span>
            <span className="art-sparkle sparkle-two" aria-hidden="true">
              ✦
            </span>
          </div>
          <span className="hero-index" aria-hidden="true">
            {content.hero.index}
          </span>
        </section>

        <section className="problem-section section-shell" id="problem">
          <div className="section-heading">
            <p className="eyebrow">{content.problem.eyebrow}</p>
            <h2>{content.problem.title}</h2>
            <p className="section-description">{content.problem.description}</p>
          </div>
          <div className="problem-grid">
            {content.problem.items.map((item) => (
              <article className="problem-card" key={item.text}>
                <span className="card-number">{item.number}</span>
                <span className="problem-card-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="steps-section section-shell" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">{content.steps.eyebrow}</p>
            <h2>{content.steps.title}</h2>
            <p className="section-description">{content.steps.description}</p>
          </div>
          <div className="steps-grid">
            {content.steps.items.map((step, index) => (
              <article className="step-card" key={step.title}>
                <div className="step-card-top">
                  <span className="step-number">{step.number}</span>
                  <span className="step-symbol" aria-hidden="true">
                    {content.steps.symbols[index]}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index < content.steps.items.length - 1 && (
                  <span className="step-connector" aria-hidden="true">
                    →
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-shell" id="faq">
          <div className="section-heading">
            <p className="eyebrow">{content.faq.eyebrow}</p>
            <h2>{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="savings-section section-shell" id="savings">
          <div className="section-heading">
            <p className="eyebrow">{content.savings.eyebrow}</p>
            <h2>{content.savings.title}</h2>
            <p className="section-description">{content.savings.description}</p>
          </div>
          <div className="comparison-card">
            <div className="comparison-side comparison-before">
              <span className="comparison-label">
                {content.savings.before.label}
              </span>
              <span className="comparison-illustration bulk-illustration" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <strong>{content.savings.before.title}</strong>
              <p>{content.savings.before.description}</p>
            </div>
            <span className="comparison-arrow" aria-hidden="true">
              →
            </span>
            <div className="comparison-side comparison-after">
              <span className="comparison-label">
                {content.savings.after.label}
              </span>
              <span className="comparison-illustration share-illustration" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <strong>{content.savings.after.title}</strong>
              <p>{content.savings.after.description}</p>
            </div>
            <div className="saving-result">
              <span className="result-sparkle" aria-hidden="true">
                ✦
              </span>
              <span>{content.savings.result.label}</span>
              <strong>{content.savings.result.title}</strong>
            </div>
          </div>
        </section>

        <section className="safety-section section-shell" id="safety">
          <div className="safety-intro">
            <p className="eyebrow">{content.safety.eyebrow}</p>
            <h2>{content.safety.title}</h2>
            <p className="section-description">{content.safety.description}</p>
          </div>
          <ul className="safety-list">
            {content.safety.items.map((item) => (
              <li key={item.text}>
                <span className="safety-check" aria-hidden="true">
                  {item.number}
                </span>
                <span>{item.text}</span>
                <span className="safety-arrow" aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="launch-section section-shell" id="launch">
          <div className="launch-card">
            <span className="launch-decoration launch-decoration-one" aria-hidden="true" />
            <span className="launch-decoration launch-decoration-two" aria-hidden="true" />
            <p className="eyebrow">{content.launch.eyebrow}</p>
            <h2>{content.launch.title}</h2>
            <p className="launch-description">{content.launch.description}</p>
            <span className="launch-note">{content.launch.note}</span>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">
              ㅁ
            </span>
            <span>{content.brand.name}</span>
          </a>
          <p>{content.footer.copy}</p>
          <a className="back-to-top" href="#home">
            {content.footer.backToTop}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
