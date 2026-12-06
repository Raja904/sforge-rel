export default function About() {
  return (
    <section className="section-about" id="about" aria-labelledby="about-heading">
      <div className="container-lg">
        <p className="section-eyebrow">About Achal AI</p>
        <h2 className="section-heading" id="about-heading">
          Building more reliable AI agents for production.
        </h2>
        <div className="about-content">
          <p className="about-lead">
            As AI agents take on increasingly complex workflows, debugging their failures becomes
            an engineering challenge.
          </p>
          <p className="about-text">
            Unexpected tool behaviour, API errors, retrieval issues, and multi-step execution
            failures can make problems difficult to reproduce and diagnose. Achal AI is exploring
            ways to turn scattered execution evidence into structured investigations and
            reproducible regression tests.
          </p>

          <div className="about-highlights" role="list">
            <div className="about-highlight" role="listitem">
              <div className="about-highlight__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 4h14M3 10h9M3 16h6" />
                  <circle cx="16" cy="14" r="3" />
                </svg>
              </div>
              <h3 className="about-highlight__title">Root Cause Over Raw Logs</h3>
              <p className="about-highlight__body">
                We are exploring how to connect relevant run evidence and help teams assess probable causes—not just browse more logs.
              </p>
            </div>

            <div className="about-highlight" role="listitem">
              <div className="about-highlight__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 10 7 14 17 4" />
                  <path d="M13 4h4v4" />
                </svg>
              </div>
              <h3 className="about-highlight__title">Evidence-Driven Debugging</h3>
              <p className="about-highlight__body">
                Keep traces, tool calls, API responses, and expected outcomes in view while investigating an agent run.
              </p>
            </div>

            <div className="about-highlight" role="listitem">
              <div className="about-highlight__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5h12v11H4z" />
                  <path d="M7 2v6M13 2v6M7 12h6" />
                </svg>
              </div>
              <h3 className="about-highlight__title">Regression Testing</h3>
              <p className="about-highlight__body">
                Work toward turning confirmed failures into reproducible tests teams can run against future changes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
