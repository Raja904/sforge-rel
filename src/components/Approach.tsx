const steps = [
  {
    id: "gather-evidence",
    number: "01",
    title: "Gather the evidence",
    body: "Bring together relevant execution traces, logs, tool calls, API responses, and expected outcomes to understand the run in context.",
  },
  {
    id: "investigate-failure",
    number: "02",
    title: "Investigate the failure",
    body: "Identify which step failed, examine the available evidence, and assess the probable root cause—with the supporting details visible to your team.",
  },
  {
    id: "make-fix-reusable",
    number: "03",
    title: "Turn failures into regression tests",
    body: "Help convert confirmed failures into reproducible tests, giving teams a way to catch similar issues in future changes.",
  },
];

export default function Approach() {
  return (
    <section className="section-approach" id="approach" aria-labelledby="approach-heading">
      <div className="container-lg">
        <p className="section-eyebrow">How it works</p>
        <h2 className="section-heading" id="approach-heading">
          From failure signal to root cause — in one workflow.
        </h2>
        <p className="section-intro">
          We are building toward a workflow that helps teams move from scattered run data to a
          clearer investigation and reusable tests. The current product is an early prototype.
        </p>

        <div className="approach-diagram" aria-hidden="true">
          <ApproachDiagram />
        </div>

        <div className="approach-steps" role="list">
          {steps.map((step) => (
            <div key={step.id} id={step.id} className="approach-step" role="listitem">
              <div className="approach-step__number" aria-hidden="true">{step.number}</div>
              <h3 className="approach-step__title">{step.title}</h3>
              <p className="approach-step__body">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ApproachDiagram() {
  const nodes = [
    { x: 70, y: 35, label: "Traces" },
    { x: 210, y: 35, label: "Execution Logs" },
    { x: 370, y: 35, label: "Tool Calls" },
    { x: 530, y: 35, label: "API Responses" },
  ];
  const midX = 300;
  const midY = 100;

  return (
    <svg
      viewBox="0 0 600 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      {nodes.map((node) => (
        <g key={node.label}>
          <rect x={node.x - 52} y={node.y - 14} width={104} height={28} rx={6} fill="#ffffff" stroke="#dce6f2" strokeWidth={1.25} />
          <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#071426" fontSize={11} fontWeight={600} fontFamily="system-ui, -apple-system, sans-serif">
            {node.label}
          </text>
          <line x1={node.x} y1={node.y + 14} x2={midX} y2={midY - 14} stroke="#4388f5" strokeOpacity={0.35} strokeWidth={1.25} strokeDasharray="3 3" />
        </g>
      ))}

      <rect x={midX - 95} y={midY - 14} width={190} height={30} rx={6} fill="#071426" stroke="#4388f5" strokeWidth={1.5} />
      <text x={midX} y={midY + 5} textAnchor="middle" fill="#ffffff" fontSize={12} fontWeight={700} fontFamily="system-ui, -apple-system, sans-serif">
        Failure investigation
      </text>
      <line x1={midX} y1={midY + 16} x2={midX} y2={138} stroke="#4388f5" strokeOpacity={0.6} strokeWidth={1.5} />
      <polygon points={`${midX - 4},138 ${midX + 4},138 ${midX},144`} fill="#4388f5" />
      <rect x={midX - 80} y={145} width={160} height={24} rx={6} fill="#ffffff" stroke="#4388f5" strokeWidth={1.25} />
      <text x={midX} y={161} textAnchor="middle" fill="#071426" fontSize={11} fontWeight={600} fontFamily="system-ui, -apple-system, sans-serif">
        Reproducible test
      </text>
    </svg>
  );
}
