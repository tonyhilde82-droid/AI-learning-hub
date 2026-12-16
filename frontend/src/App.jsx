const learningAreas = [
  {
    number: "01",
    title: "Explore learning notes",
    description: "Discover clear, structured learning materials for your education level.",
    label: "Learning library"
  },
  {
    number: "02",
    title: "Practice with assessments",
    description: "Build confidence with quizzes, practice tests, and guided feedback.",
    label: "Assessments"
  },
  {
    number: "03",
    title: "Learn with AI",
    description: "Get help understanding difficult concepts and creating study plans.",
    label: "AI study assistant"
  }
];

function App() {
  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="AI Learning Hub home">
          <span className="brand-mark">A</span>
          <span>AI Learning <strong>Hub</strong></span>
        </a>
        <a className="nav-link" href="#learning">Explore platform <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> YOUR LEARNING JOURNEY STARTS HERE</p>
          <h1>Make learning<br /><span>limitless.</span></h1>
          <p className="hero-description">
            One place to explore knowledge, practice what you learn, and get
            guidance from AI — built for every stage of education.
          </p>
          <a className="primary-button" href="#learning">Explore the platform <span aria-hidden="true">→</span></a>
          <div className="education-levels">
            <span>PRIMARY</span><i /> <span>SECONDARY</span><i /> <span>UNIVERSITY</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Learning dashboard preview">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="learning-card card-main">
            <div className="card-topline"><span>YOUR LEARNING SPACE</span><span className="sparkle">✳</span></div>
            <div className="card-graphic"><span className="graphic-core">AI</span><span className="graphic-node node-a">✦</span><span className="graphic-node node-b">∑</span><span className="graphic-node node-c">⌘</span></div>
            <p className="card-caption">Curiosity is your superpower.</p>
            <p className="card-subcaption">Learn something extraordinary today.</p>
          </div>
          <div className="floating-chip chip-top">✦ AI-powered learning</div>
          <div className="floating-chip chip-bottom"><span className="chip-check">✓</span> Progress at your pace</div>
        </div>
      </section>

      <section className="learning-section" id="learning">
        <div className="section-heading">
          <div><p className="eyebrow">BUILT AROUND YOU</p><h2>Everything you need to <span>grow.</span></h2></div>
          <p>From your first lesson to your next big idea, your learning tools live in one connected space.</p>
        </div>
        <div className="feature-grid">
          {learningAreas.map((area) => (
            <article className="feature-card" key={area.number}>
              <div className="feature-number">{area.number}</div>
              <p className="feature-label">{area.label}</p>
              <h3>{area.title}</h3>
              <p className="feature-description">{area.description}</p>
              <span className="feature-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer><span>AI Learning Hub</span><span>Knowledge for every learner. Possibility without limits.</span></footer>
    </main>
  );
}

export default App;
