const problems = [
  {
    id: "scattered-evidence",
    icon: (
      <svg className="problem-card__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="3" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <rect x="15" y="3" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <rect x="8.5" y="15" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
        <path d="M5.5 9v3h13V9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    ),
    title: "Evidence is everywhere — and connected nowhere.",
    body: "A single failure can leave clues across execution traces, logs, tool calls, API responses, and conversation history. Finding the relevant sequence often means switching between systems by hand.",
  },
  {
    id: "expensive-investigations",
    icon: (
      <svg className="problem-card__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
        <polyline points="12 7 12 12 15.5 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Investigations eat engineering hours.",
    body: "Reconstructing a multi-step agent run takes careful comparison of inputs, tool behaviour, and outputs. Engineers need evidence they can inspect—not another opaque answer to verify.",
  },
  {
    id: "recurring-failures",
    icon: (
      <svg className="problem-card__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 12a8 8 0 0 1 14.5-4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <polyline points="18.5 3.5 18.5 7.5 14.5 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 12a8 8 0 0 1-14.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <polyline points="5.5 20.5 5.5 16.5 9.5 16.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "The same failure comes back.",
    body: "If a confirmed incident is not captured in a repeatable test, similar behaviour can slip through later changes. Teams need a practical path from debugging evidence to regression coverage.",
  },
];

export default function Problem() {
  return (
    <section className="section-problem" id="problem" aria-labelledby="problem-heading">
      <div className="container-lg">
        <p className="section-eyebrow">The problem we solve</p>
        <h2 className="section-heading" id="problem-heading">
          AI agent failures are hard to diagnose. We want to make them easier to understand.
        </h2>
        <p className="section-intro">
          When agents fail across multiple steps and services, teams have to piece together what
          happened from incomplete, scattered evidence. We are exploring ways to make that
          investigation more structured and reproducible.
        </p>

        <div className="problem-cards" role="list">
          {problems.map((problem) => (
            <div key={problem.id} id={problem.id} className="problem-card" role="listitem">
              <div className="problem-card__icon-wrap">{problem.icon}</div>
              <h3 className="problem-card__title">{problem.title}</h3>
              <p className="problem-card__body">{problem.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
