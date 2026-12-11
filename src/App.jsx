import { useEffect, useRef, useState } from 'react'
import { translations } from './translations'

const navigation = ['#about', '#expertise', '#journey']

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

function Header({ content, language, onChangeLanguage, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={content.home} onClick={closeMenu}>
        <span className="wordmark__mark">ar<span>.</span></span>
        <span className="wordmark__name">Antoine Rolland</span>
      </a>

      <div className="header-controls">
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? content.lightMode : content.darkMode}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? content.close : content.menu}</span>
          <span className={`menu-toggle__icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <nav
        className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label={content.navigation}
      >
        {navigation.map((href, index) => (
          <a key={href} href={href} onClick={closeMenu}>
            {content.nav[index]}
          </a>
        ))}
        <a
          className="nav-contact"
          href="https://github.com/a-rolland"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          {content.contactLink} <ArrowIcon diagonal />
        </a>
        <select
          className="language-select"
          aria-label={content.language}
          value={language}
          onChange={(event) => onChangeLanguage(event.target.value)}
        >
          <option value="en" lang="en" aria-label="English">EN</option>
          <option value="fr" lang="fr" aria-label="Français">FR</option>
          <option value="es" lang="es" aria-label="Español">ES</option>
        </select>
      </nav>
    </header>
  )
}

function CodeCard({ content }) {
  return (
    <div className="code-card" aria-label={content.label}>
      <div className="code-card__topbar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="code-card__filename">profile.graphql</span>
        <span className="code-card__status"><i /> {content.ready}</span>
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
        <div className="result-heading"><span className="result-check">✓</span> {content.resolved} <span className="result-time">42ms</span></div>
        <div className="result-content">
          <span className="result-brace">{'{'}</span>
          <span><span className="syntax-blue">developer</span>: <span className="syntax-green">"Antoine Rolland"</span></span>
          <span className="result-brace">{'}'}</span>
        </div>
      </div>
      <div className="code-card__badge">
        <span className="badge-orbit" aria-hidden="true"><span /></span>
        <span>{content.badge}<br /><strong>{content.badgeEmphasis}</strong></span>
      </div>
    </div>
  )
}

function Hero({ content, code }) {
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero__copy">
        <div className="eyebrow"><span className="eyebrow__dot" /> {content.role} <span className="eyebrow__divider">/</span> {content.interest}</div>
        <h1>{content.heading} <span>{content.emphasis}</span></h1>
        <p className="hero__intro">{content.intro}</p>
        <div className="hero__actions">
          <a className="button button--dark" href="#expertise">
            {content.more} <ArrowIcon />
          </a>
          <a className="text-link" href="#contact">{content.connect} <ArrowIcon diagonal /></a>
        </div>
        <div className="hero__note">
          <span className="hero__note-line" />
          <span>{content.note}</span>
        </div>
      </div>
      <div className="hero__visual">
        <div className="visual-orbit visual-orbit--one" aria-hidden="true" />
        <div className="visual-orbit visual-orbit--two" aria-hidden="true" />
        <CodeCard content={code} />
        <div className="visual-caption"><span>{content.caption}</span><span>{content.captionPeriod}</span></div>
      </div>
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        {content.scroll}
      </div>
    </section>
  )
}

function IntroStrip({ content }) {
  return (
    <section className="intro-strip" aria-label={content.label}>
      <div className="section-wrap intro-strip__inner">
        <div className="intro-strip__label"><span className="mini-star">✳</span> {content.heading}</div>
        {content.facts.map(([first, second], index) => (
          <div className={`intro-fact${index === 2 ? ' intro-fact--last' : ''}`} key={index}>
            <span className="intro-fact__number">{['’21', '’24', '∞'][index]}</span>
            <span>{first}<br /><strong>{second}</strong></span>
          </div>
        ))}
      </div>
    </section>
  )
}

function About({ content }) {
  return (
    <section className="about section-wrap section-pad" id="about">
      <div className="section-kicker"><span>01</span> {content.kicker}</div>
      <div className="about__content">
        <h2>{content.heading} <span>{content.emphasis}</span></h2>
        <div className="about__text">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link text-link--underlined" href="https://github.com/a-rolland" target="_blank" rel="noreferrer">
            {content.link} <ArrowIcon diagonal />
          </a>
        </div>
      </div>
      <div className="about__stamp" aria-hidden="true">
        <span>{content.stamp[0]}</span><span className="stamp-star">✳</span><span>{content.stamp[1]}</span>
      </div>
    </section>
  )
}

function Expertise({ content }) {
  return (
    <section className="expertise section-pad" id="expertise">
      <div className="section-wrap">
        <div className="section-kicker"><span>02</span> {content.kicker}</div>
        <div className="expertise__heading">
          <h2>{content.heading}<br /><span>{content.emphasis}</span></h2>
          <p>{content.intro}</p>
        </div>
        <div className="expertise__grid">
          {content.cards.map((item, index) => (
            <article className={`expertise-card expertise-card--${['react', 'graphql', 'craft'][index]}`} key={index}>
              <div className="expertise-card__top"><span>0{index + 1} / 03</span><span className="expertise-card__symbol" aria-hidden="true">{['⌘', '◇', '✳'][index]}</span></div>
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

function Journey({ content }) {
  return (
    <section className="journey section-wrap section-pad" id="journey">
      <div className="section-kicker"><span>03</span> {content.kicker}</div>
      <div className="journey__layout">
        <h2>{content.heading}<br /><span>{content.emphasis}</span></h2>
        <div className="journey__timeline">
          {content.items.map((item, index) => (
            <article className={`timeline-item${index === 2 ? ' timeline-item--now' : ''}`} key={index}>
              <span className="timeline-item__year">{['2021', '2024', content.now][index]}</span>
              <span className="timeline-item__dot" aria-hidden="true" />
              <div><h3>{item.title}</h3><p>{item.copy}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact({ content }) {
  return (
    <section className="contact">
      <div className="section-wrap contact__inner" id="contact">
        <div className="section-kicker section-kicker--light"><span>04</span> {content.kicker}</div>
        <div className="contact__content">
          <div>
            <p className="contact__eyebrow">{content.eyebrow}</p>
            <h2>{content.heading}<br /><span>{content.emphasis}</span></h2>
          </div>
          <div className="contact__aside">
            <p>{content.copy}</p>
            <a className="button button--light" href="https://github.com/a-rolland" target="_blank" rel="noreferrer">
              {content.link} <ArrowIcon diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ content }) {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark wordmark--footer" href="#top">
        <span className="wordmark__mark">ar<span>.</span></span>
        <span className="wordmark__name">Antoine Rolland</span>
      </a>
      <span className="site-footer__note">{content.note}</span>
      <a className="site-footer__top" href="#top">{content.top} <span aria-hidden="true">↑</span></a>
      <span className="site-footer__copyright">© {new Date().getFullYear()} ANTOINE ROLLAND</span>
    </footer>
  )
}

function AmbientBackground() {
  const backgroundRef = useRef(null)

  useEffect(() => {
    const background = backgroundRef.current
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = null

    const updatePosition = () => {
      frame = null
      const scroll = window.scrollY
      background.style.setProperty('--drift-one', `${Math.sin(scroll / 500) * -80}px`)
      background.style.setProperty('--drift-two', `${Math.sin(scroll / 650) * 70}px`)
    }

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updatePosition)
    }

    const updateMotion = () => {
      window.removeEventListener('scroll', onScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = null

      if (motionPreference.matches) {
        background.style.removeProperty('--drift-one')
        background.style.removeProperty('--drift-two')
      } else {
        updatePosition()
        window.addEventListener('scroll', onScroll, { passive: true })
      }
    }

    updateMotion()
    motionPreference.addEventListener('change', updateMotion)
    return () => {
      window.removeEventListener('scroll', onScroll)
      motionPreference.removeEventListener('change', updateMotion)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="ambient-background" ref={backgroundRef} aria-hidden="true">
      <div className="ambient-background__glow ambient-background__glow--one" />
      <div className="ambient-background__glow ambient-background__glow--two" />
    </div>
  )
}

export default function App() {
  const [language, setLanguage] = useState(() => {
    try {
      const savedLanguage = localStorage.getItem('language')
      return Object.hasOwn(translations, savedLanguage) ? savedLanguage : 'en'
    } catch (error) {
      console.warn('Could not read the saved language preference.', error)
      return 'en'
    }
  })
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const [hasManualTheme, setHasManualTheme] = useState(
    () => document.documentElement.dataset.themePreference === 'manual',
  )
  const content = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.title
    document.querySelector('meta[name="description"]').content = content.description
  }, [language, content])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1e1e1e' : '#ffffff'
  }, [theme])

  useEffect(() => {
    if (hasManualTheme) return

    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const updateTheme = (event) => setTheme(event.matches ? 'dark' : 'light')
    preference.addEventListener('change', updateTheme)
    updateTheme(preference)
    return () => preference.removeEventListener('change', updateTheme)
  }, [hasManualTheme])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    setHasManualTheme(true)
    try {
      localStorage.setItem('theme', nextTheme)
    } catch (error) {
      console.warn('Could not save the theme preference.', error)
    }
  }

  const changeLanguage = (nextLanguage) => {
    if (!Object.hasOwn(translations, nextLanguage)) return
    setLanguage(nextLanguage)
    try {
      localStorage.setItem('language', nextLanguage)
    } catch (error) {
      console.warn('Could not save the language preference.', error)
    }
  }

  return (
    <>
      <AmbientBackground />
      <Header content={content} language={language} onChangeLanguage={changeLanguage} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero content={content.hero} code={content.code} />
        <IntroStrip content={content.glance} />
        <About content={content.about} />
        <Expertise content={content.expertise} />
        <Journey content={content.journey} />
        <Contact content={content.contact} />
      </main>
      <Footer content={content.footer} />
    </>
  )
}
