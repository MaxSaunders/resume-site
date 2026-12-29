import { useEffect } from 'react'
import Waffle from './Waffle'
import { background, experience, links, moreProjects, projects, work } from './content'

const mailto = `mailto:${links.email}`

const Header = () => (
  <header className='site-header wrap'>
    <a className='site-name' href='#top'>Max Saunders</a>
    <nav aria-label='Main'>
      <a href='#work'>Work</a>
      <a href='#experience'>Experience</a>
      <a href='#projects'>Projects</a>
      <a href='#contact'>Contact</a>
    </nav>
  </header>
)

const Hero = () => (
  <section className='hero wrap'>
    <div className='hero-text'>
      <h1>I design cloud systems and build the apps that run on them.</h1>
      <p>
        I’m Max, a cloud architect at Caylent. I’ve spent six years building web apps
        and the AWS infrastructure behind them, and I lead a three-person development team.
      </p>
      <div className='actions'>
        <a className='button' href={links.resume}>View resume</a>
        <a className='button button-quiet' href={mailto}>Email me</a>
      </div>
    </div>
    <Waffle />
  </section>
)

const Work = () => (
  <section id='work' className='section wrap'>
    <h2>Selected work</h2>
    <article className='result'>
      <div>
        <h3>A client’s process improved by 500%</h3>
        <p>On a consulting project, I helped a client get the same work done six times as fast.</p>
      </div>
      <dl className='result-bars'>
        <div className='result-before'><dt>Before</dt><dd>Original time</dd></div>
        <div className='result-after'><dt>After</dt><dd>One sixth of the time</dd></div>
      </dl>
    </article>
    <div className='work-pair'>
      {work.map(({ title, company, body }) => (
        <article key={title}>
          <h3>{title}</h3>
          <p className='muted'>{company}</p>
          <p>{body}</p>
        </article>
      ))}
    </div>
  </section>
)

const Experience = () => (
  <section id='experience' className='section section-tint'>
    <div className='wrap'>
      <div className='section-head'>
        <h2>Experience</h2>
        <a href={links.resume}>View the full resume (PDF)</a>
      </div>
      {experience.map(({ company, about, roles }) => (
        <article className='job' key={company}>
          <div>
            <h3>{company}</h3>
            <p className='muted'>{about}</p>
          </div>
          <div className='job-roles'>
            {roles.map(({ title, dates, points }) => (
              <div key={title}>
                <h4>{title}</h4>
                <p className='muted'>{dates}</p>
                <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            ))}
          </div>
        </article>
      ))}
      <h2 className='background-title'>Skills and background</h2>
      <dl className='background'>
        {background.map(({ label, text }) => (
          <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
        ))}
      </dl>
    </div>
  </section>
)

const Projects = () => (
  <section id='projects' className='section wrap'>
    <h2>Side projects</h2>
    <p className='lede'>Things I built for fun. The puzzle at the top of this page started as one of them.</p>
    <div className='projects'>
      {projects.map(({ title, body, href, image, alt }) => (
        <article key={title}>
          <img src={image} alt={alt} width='1416' height='744' loading='lazy' />
          <h3><a href={href}>{title}</a></h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
    <p className='more-projects'>
      Also playable:{' '}
      {moreProjects.map(({ title, href }, i) => (
        <span key={title}>{i > 0 && ', '}<a href={href}>{title}</a></span>
      ))}
      . Code is on <a href={links.github}>GitHub</a>.
    </p>
  </section>
)

const Contact = () => (
  <footer id='contact' className='contact'>
    <div className='wrap'>
      <h2>Hiring, or have something you need built?</h2>
      <p>Email is the best way to reach me.</p>
      <a className='contact-email' href={mailto}>{links.email}</a>
      <p className='contact-links'>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.github}>GitHub</a>
        <a href={links.resume}>Resume</a>
      </p>
    </div>
  </footer>
)

const App = () => {
  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const { hash } = window.location
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <a className='skip-link' href='#work'>Skip to work</a>
      <div id='top' className='top'>
        <Header />
        <Hero />
      </div>
      <main>
        <Work />
        <Experience />
        <Projects />
      </main>
      <Contact />
    </>
  )
}

export default App
