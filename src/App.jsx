import { useState } from 'react'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Journey', href: '#journey' },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Antoine Rolland, home" onClick={closeMenu}>
        <span className="wordmark__mark">ar<span>.</span></span>
        <span className="wordmark__name">Antoine Rolland</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? 'Close' : 'Menu'}</span>
        <span className={`menu-toggle__icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a
          className="nav-contact"
          href="https://github.com/a-rolland"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Get in touch <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}

function CodeCard() {
  return (
    <div className="code-card" aria-label="Decorative GraphQL code illustration">
      <div className="code-card__topbar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="code-card__filename">profile.graphql</span>
        <span className="code-card__status"><i /> ready</span>
      </div>
      <div className="code-card__body">
        <div className="code-line"><span className="line-number">01</span><span className="syntax-purple">query</span> <span className="syntax-yellow">GetGoodIdeas</span> {'{'}</div>
        <div className="code-line"><span className="line-number">02</span>  <span className="syntax-blue">developer</span> {'{'}</div>
        <div className="code-line"><span className="line-number">03</span>    name</div>
        <div className="code-line"><span className="line-number">04</span>    craft</div>
        <div className="code-line"><span className="line-number">05</span>    curiosity</div>
        <div className="code-line"><span className="line-number">06</span>  {'}'}</div>
        <div className="code-line"><span className="line-number">07</span>{'}'}</div>
      </div>
      <div className="code-card__result">
        <div className="result-heading"><span className="result-check">✓</span> QUERY RESOLVED <span className="result-time">42ms</span></div>
        <div className="result-content">
          <span className="result-brace">{'{'}</span>
          <span><span className="syntax-blue">developer</span>: <span className="syntax-green">"Antoine Rolland"</span></span>
          <span className="result-brace">{'}'}</span>
        </div>
      </div>
      <div className="code-card__badge">
        <span className="badge-orbit" aria-hidden="true"><span /></span>
        <span>Building for the web<br /><strong>one detail at a time</strong></span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero__copy">
        <div className="eyebrow"><span className="eyebrow__dot" /> REACT DEVELOPER <span className="eyebrow__divider">/</span> GRAPHQL ENTHUSIAST</div>
        <h1>I build for the web, <span>with care.</span></h1>
        <p className="hero__intro">
          I’m Antoine, a React developer since 2021. Since 2024, GraphQL has been part of my everyday toolkit.
          I enjoy making thoughtful interfaces and the systems behind them.
        </p>
        <div className="hero__actions">
          <a className="button button--dark" href="#expertise">
            A little more about me <ArrowIcon />
          </a>
          <a className="text-link" href="#contact">Let’s connect <ArrowIcon diagonal /></a>
        </div>
        <div className="hero__note">
          <span className="hero__note-line" />
          <span>Good software is equal parts logic and empathy.</span>
        </div>
      </div>
      <div className="hero__visual">
        <div className="visual-orbit visual-orbit--one" aria-hidden="true" />
        <div className="visual-orbit visual-orbit--two" aria-hidden="true" />
        <CodeCard />
        <div className="visual-caption"><span>01 — A curious mind</span><span>FRONTEND / 2021—NOW</span></div>
      </div>
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        SCROLL TO EXPLORE
      </div>
    </section>
  )
}

function IntroStrip() {
  return (
    <section className="intro-strip" aria-label="At a glance">
      <div className="section-wrap intro-strip__inner">
        <div className="intro-strip__label"><span className="mini-star">✳</span> A FEW THINGS ABOUT MY WORK</div>
        <div className="intro-fact"><span className="intro-fact__number">’21</span><span>Building with<br /><strong>React since 2021</strong></span></div>
        <div className="intro-fact"><span className="intro-fact__number">’24</span><span>GraphQL in my<br /><strong>daily workflow</strong></span></div>
        <div className="intro-fact intro-fact--last"><span className="intro-fact__number">∞</span><span>Always learning,<br /><strong>always iterating</strong></span></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section-wrap section-pad" id="about">
      <div className="section-kicker"><span>01</span> A BIT ABOUT ME</div>
      <div className="about__content">
        <h2>Curiosity is my<br />favorite <span>framework.</span></h2>
        <div className="about__text">
          <p>
            I’m drawn to the point where a useful idea becomes something people can actually use.
            My work sits at the intersection of frontend engineering, clean data, and considered design.
          </p>
          <p>
            From shaping a component to following a GraphQL query through an app, I like understanding
            how the pieces fit together — and making each one a little better.
          </p>
          <a className="text-link text-link--underlined" href="https://github.com/a-rolland" target="_blank" rel="noreferrer">
            Find me on GitHub <ArrowIcon diagonal />
          </a>
        </div>
      </div>
      <div className="about__stamp" aria-hidden="true">
        <span>THOUGHTFUL BY DESIGN</span><span className="stamp-star">✳</span><span>BUILT WITH INTENTION</span>
      </div>
    </section>
  )
}

const expertise = [
  {
    number: '01',
    title: 'React development',
    copy: 'Building clear, component-driven interfaces with a focus on the details people feel, even when they can’t see them.',
    tag: 'SINCE 2021',
    className: 'expertise-card--react',
  },
  {
    number: '02',
    title: 'GraphQL, every day',
    copy: 'Working with GraphQL as part of my daily development workflow since 2024 — connecting the data layer to the experience.',
    tag: 'DAILY PRACTICE',
    className: 'expertise-card--graphql',
  },
  {
    number: '03',
    title: 'Careful craft',
    copy: 'Thoughtful interactions, readable code, and interfaces that stay useful as a product grows.',
    tag: 'ALWAYS IN PROGRESS',
    className: 'expertise-card--craft',
  },
]

function Expertise() {
  return (
    <section className="expertise section-pad" id="expertise">
      <div className="section-wrap">
        <div className="section-kicker"><span>02</span> WHAT I BRING</div>
        <div className="expertise__heading">
          <h2>The tools change.<br /><span>The care stays.</span></h2>
          <p>A few things I bring to the work, and keep getting better at.</p>
        </div>
        <div className="expertise__grid">
          {expertise.map((item) => (
            <article className={`expertise-card ${item.className}`} key={item.number}>
              <div className="expertise-card__top"><span>{item.number} / 03</span><span className="expertise-card__symbol" aria-hidden="true">{item.number === '01' ? '⌘' : item.number === '02' ? '◇' : '✳'}</span></div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
              <span className="expertise-card__tag">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="journey section-wrap section-pad" id="journey">
      <div className="section-kicker"><span>03</span> THE JOURNEY SO FAR</div>
      <div className="journey__layout">
        <h2>Learning by<br /><span>building.</span></h2>
        <div className="journey__timeline">
          <article className="timeline-item">
            <span className="timeline-item__year">2021</span>
            <span className="timeline-item__dot" aria-hidden="true" />
            <div><h3>Started building with React</h3><p>Found my way into frontend development, one component and one new question at a time.</p></div>
          </article>
          <article className="timeline-item">
            <span className="timeline-item__year">2024</span>
            <span className="timeline-item__dot" aria-hidden="true" />
            <div><h3>GraphQL became daily practice</h3><p>Started working with GraphQL day to day, deepening my understanding of how data shapes an interface.</p></div>
          </article>
          <article className="timeline-item timeline-item--now">
            <span className="timeline-item__year">NOW</span>
            <span className="timeline-item__dot" aria-hidden="true" />
            <div><h3>Still curious. Still shipping.</h3><p>Bringing the pieces together to build web experiences that feel simple and work beautifully.</p></div>
          </article>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact">
      <div className="section-wrap contact__inner" id="contact">
        <div className="section-kicker section-kicker--light"><span>04</span> YOUR TURN</div>
        <div className="contact__content">
          <div>
            <p className="contact__eyebrow">HAVE SOMETHING GOOD IN MIND?</p>
            <h2>Let’s make<br />it <span>happen.</span></h2>
          </div>
          <div className="contact__aside">
            <p>Have an idea, a challenge, or just want to talk frontend? I’d love to hear what you’re working on.</p>
            <a className="button button--light" href="https://github.com/a-rolland" target="_blank" rel="noreferrer">
              Say hello on GitHub <ArrowIcon diagonal />
            </a>
          </div>
        </div>
        <div className="contact__decoration" aria-hidden="true"><span>AR</span><i>✳</i></div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark wordmark--footer" href="#top">
        <span className="wordmark__mark">ar<span>.</span></span>
        <span className="wordmark__name">Antoine Rolland</span>
      </a>
      <span className="site-footer__note">Made with care, and a little React.</span>
      <a className="site-footer__top" href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
      <span className="site-footer__copyright">© {new Date().getFullYear()} ANTOINE ROLLAND</span>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <IntroStrip />
        <About />
        <Expertise />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
