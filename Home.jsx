import { Link } from "react-router-dom";
import AiAssistant from "../components/AiAssistant";
import {
  contactCards,
  featuredNumbers,
  heroStats,
  homeJourney,
  liveProjectCards,
  profile,
  projects,
  proofPoints,
  signatureSkills,
  workHighlights
} from "../data/portfolio";

function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <section className="hero hero-premium" id="home">
        <div className="container hero-layout premium-hero-grid">
          <div className="hero-copy reveal-up">
            <span className="eyebrow">Web developer portfolio</span>
            <h1>
              A starter portfolio with <span>real personality</span>, practical projects, and an AI assistant.
            </h1>
            <p className="hero-summary">
              {profile.intro} This home page is structured like a launch-ready template, so the
              core sections already feel polished for recruiters and clients.
            </p>

            <div className="hero-actions">
              <a className="cta-btn" href="#projects">View My Work</a>
              <a className="ghost-btn" href="#contact">Hire Me</a>
            </div>

            <div className="hero-stat-grid">
              {heroStats.map((item) => (
                <article className="metric-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual-stack reveal-scale">
            <article className="hero-profile-card floating-card">
              <div className="hero-photo-card">
                <img src={profile.profileImage} alt={profile.name} />
              </div>
              <div className="hero-profile-copy">
                <p>{profile.name}</p>
                <span>{profile.roleFocus}</span>
              </div>
            </article>

            <article className="hero-glass-card glow-card">
              <span>Current company</span>
              <strong>{profile.company}</strong>
              <p>{profile.companyLine}</p>
            </article>

            <article className="hero-mini-panel">
              <span>Direct contact</span>
              <strong>{profile.email}</strong>
              <p>{profile.phone}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="about">
        <div className="container">
          <div className="section-head section-head-inline">
            <div>
              <p className="eyebrow">About the profile</p>
              <h2 className="section-title">A profile shaped for both product teams and business environments.</h2>
            </div>
            <Link className="outline-btn light-outline" to="/about">Read Full Story</Link>
          </div>

          <div className="feature-grid">
            {proofPoints.map((item) => (
              <article className="feature-card dark-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="journey-grid">
            {homeJourney.map((item, index) => (
              <article className="timeline-card" key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container spotlight-band">
          {featuredNumbers.map((item) => (
            <article className="number-card" key={item.label}>
              <span>{item.value}</span>
              <strong>{item.label}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container split-panel">
          <article className="spotlight-card spotlight-large">
            <p className="eyebrow">Skills and strengths</p>
            <h2 className="section-title">Real workplace experience meets frontend growth.</h2>
            <p className="section-sub">
              This section mirrors the kind of balanced summary a strong starter portfolio needs:
              technical learning, business understanding, and dependable execution.
            </p>
            <div className="skill-showcase-grid">
              {signatureSkills.map((group) => (
                <article className="skill-story-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                  <div className="tech-row">
                    {group.stack.map((item) => (
                      <span className="pill" key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <ul className="insight-list compact-list">
              {workHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="cta-btn" to="/resume">Open Resume</Link>
          </article>

          <article className="spotlight-card soft-panel">
            <p className="eyebrow">What this template already includes</p>
            <h2 className="section-title">The starter structure is ready to customize.</h2>
            <div className="feature-grid single-column-grid">
              <article className="feature-card">
                <h3>Hero with motion</h3>
                <p>Animated cards, layered backgrounds, and a clear headline make the first screen feel intentional.</p>
              </article>
              <article className="feature-card">
                <h3>Project-driven story</h3>
                <p>Portfolio demos are presented as useful business tools instead of generic practice work.</p>
              </article>
              <article className="feature-card">
                <h3>Safe AI setup</h3>
                <p>The assistant uses a server endpoint, so the API key stays off the client and voice playback happens in the browser.</p>
              </article>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <div className="section-head section-head-inline">
            <div>
              <p className="eyebrow">Featured projects</p>
              <h2 className="section-title">Selected interfaces that make the portfolio feel alive.</h2>
            </div>
            <Link className="outline-btn" to="/projects">See All Projects</Link>
          </div>

          <div className="project-grid featured-project-grid">
            {featuredProjects.map((project) => (
              <article className="project-card project-showcase-card" key={project.route}>
                <div className="project-card-cover" style={{ background: project.accent }} />
                <span className="mini-tag">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="mini-metrics">
                  {project.metrics.map((metric) => (
                    <span className="metric-pill" key={metric}>{metric}</span>
                  ))}
                </div>
                <Link className="cta-btn" to={project.route}>Open Demo</Link>
              </article>
            ))}
          </div>

          <div className="live-project-band">
            {liveProjectCards.map((project) => (
              <a className="live-project-tile" href={project.href} key={project.name}>
                <span>{project.label}</span>
                <strong>{project.name}</strong>
                <p>{project.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ai">
        <div className="container split-panel ai-feature-panel">
          <article className="spotlight-card spotlight-large">
            <p className="eyebrow">AI assistant</p>
            <h2 className="section-title">Ask questions about the portfolio and hear the answer out loud.</h2>
            <p className="section-sub">
              The assistant is ready for recruiter-friendly intros, interview preparation, learning
              roadmaps, and accounting workflow help. When OpenAI is configured on the server, the
              replies come live from the API; otherwise the assistant falls back gracefully.
            </p>
            <ul className="insight-list compact-list">
              <li>Server-side API integration keeps the secret key off the frontend.</li>
              <li>Voice playback uses the browser speech engine, so it works without extra setup.</li>
              <li>Prompt chips make the feature feel interactive from the first visit.</li>
            </ul>
          </article>

          <AiAssistant />
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container split-panel">
          <article className="spotlight-card spotlight-large">
            <p className="eyebrow">Contact</p>
            <h2 className="section-title">Built to make reaching out simple.</h2>
            <p className="section-sub">
              Recruiters and collaborators should not need to hunt for the next step. This section
              keeps the contact path direct and professional.
            </p>
            <div className="contact-highlight-grid">
              {contactCards.map((item) => (
                <article className="contact-quick-card" key={item.label}>
                  <span>{item.label}</span>
                  {item.href ? <a href={item.href}>{item.value}</a> : <strong>{item.value}</strong>}
                </article>
              ))}
            </div>
            <div className="hero-actions">
              <a className="cta-btn" href={profile.emailHref}>Email Me</a>
              <a className="ghost-btn" href={profile.phoneHref}>Call Me</a>
            </div>
          </article>

          <article className="spotlight-card soft-panel">
            <p className="eyebrow">Why this close works</p>
            <h2 className="section-title">A strong portfolio should end with a clear invitation.</h2>
            <ul className="insight-list compact-list">
              <li>Direct links reduce friction for recruiters.</li>
              <li>Role fit is visible without sounding vague.</li>
              <li>The design stays consistent through the final section.</li>
            </ul>
            <Link className="outline-btn" to="/contact">Open Contact Page</Link>
          </article>
        </div>
      </section>
    </>
  );
}

export default Home;
