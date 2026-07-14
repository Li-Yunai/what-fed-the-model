import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { content } from "./content.js";
import "./styles.css";

const evidenceIcons = {
  "Company-reported": "CR",
  "Independently supported": "IS",
  Disputed: "D",
  "Not publicly disclosed": "ND",
  "Outdated information": "OI",
};

function App() {
  const [roles, setRoles] = useState([]);
  const [activeStage, setActiveStage] = useState(content.lifecycle[0].id);
  const [caseChoice, setCaseChoice] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [evidenceFilter, setEvidenceFilter] = useState("All");
  const [explored, setExplored] = useState(["Collection"]);

  const selectedRoleData = content.roles.filter((role) => roles.includes(role.id));
  const selectedStage = content.lifecycle.find((stage) => stage.id === activeStage);
  const selectedCaseOption = content.caseStudy.options.find((option) => option.id === caseChoice);

  const conceptsExplored = useMemo(() => {
    const items = [...new Set(explored)].slice(0, 3);
    while (items.length < 3) items.push(content.fallbackConcepts[items.length]);
    return items;
  }, [explored]);

  const filteredRows = content.comparison.rows.filter((row) => {
    const byStage = stageFilter === "All" || row.stage === stageFilter;
    const byEvidence =
      evidenceFilter === "All" ||
      content.comparison.developers.some((developer) => row.evidence[developer] === evidenceFilter);
    return byStage && byEvidence;
  });

  function toggleRole(roleId) {
    setRoles((current) =>
      current.includes(roleId) ? current.filter((id) => id !== roleId) : [...current, roleId],
    );
  }

  function visitStage(stageId) {
    const stage = content.lifecycle.find((item) => item.id === stageId);
    setActiveStage(stageId);
    setExplored((current) => [...current, stage.title]);
  }

  function restart() {
    setRoles([]);
    setActiveStage(content.lifecycle[0].id);
    setCaseChoice("");
    setStageFilter("All");
    setEvidenceFilter("All");
    setExplored(["Collection"]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="What Fed the Model home">
          WFTM
        </a>
        <nav aria-label="Primary navigation">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="course-label">{content.course}</p>
            <h1 id="hero-title">{content.title}</h1>
            <p className="subtitle">{content.subtitle}</p>
            <p className="intro">{content.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#lifecycle">
                Explore the Data Lifecycle
              </a>
              <a className="button secondary" href="#why">
                Why this project?
              </a>
            </div>
          </div>
          <div className="theory-card" aria-label="Theory of change">
            {content.theory.map((step, index) => (
              <React.Fragment key={step}>
                <span>{step}</span>
                {index < content.theory.length - 1 && <b aria-hidden="true">-&gt;</b>}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section id="why" className="section band">
          <div className="section-heading">
            <p className="eyebrow">Project stance</p>
            <h2>Knowledge, Evidence, and Uncertainty</h2>
          </div>
          <div className="notice">
            <p>{content.evidencePolicy.statement}</p>
            <ul>
              {content.evidencePolicy.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="roles" className="section" aria-labelledby="roles-title">
          <div className="section-heading">
            <p className="eyebrow">Start with your position</p>
            <h2 id="roles-title">How do you interact with generative AI?</h2>
          </div>
          <div className="role-grid">
            {content.roles.map((role) => (
              <label className={`role-card ${roles.includes(role.id) ? "selected" : ""}`} key={role.id}>
                <input
                  type="checkbox"
                  checked={roles.includes(role.id)}
                  onChange={() => toggleRole(role.id)}
                />
                <span className="role-title">{role.title}</span>
                <span>{role.description}</span>
              </label>
            ))}
          </div>
          <div className="personal-note" aria-live="polite">
            {selectedRoleData.length ? (
              <>
                <strong>Your pathway:</strong>{" "}
                {selectedRoleData.map((role) => role.personalIntro).join(" ")}
              </>
            ) : (
              "Choose one or more roles to personalize the guide. Your selections stay in this browser session only."
            )}
          </div>
        </section>

        <section id="lifecycle" className="section band" aria-labelledby="lifecycle-title">
          <div className="section-heading">
            <p className="eyebrow">Interactive lifecycle</p>
            <h2 id="lifecycle-title">Training Data Is a Chain of Decisions</h2>
          </div>
          <div className="lifecycle-layout">
            <div className="stage-list" role="tablist" aria-label="Lifecycle stages">
              {content.lifecycle.map((stage) => (
                <button
                  key={stage.id}
                  className={stage.id === activeStage ? "active" : ""}
                  onClick={() => visitStage(stage.id)}
                  role="tab"
                  aria-selected={stage.id === activeStage}
                >
                  <span>{stage.order}</span>
                  {stage.title}
                </button>
              ))}
            </div>
            <article className="stage-panel" role="tabpanel">
              <p className="eyebrow">{selectedStage.title}</p>
              <h3>Technical Practice</h3>
              <p>{selectedStage.technical}</p>
              <h3>Social and Institutional Questions</h3>
              <ul>
                {selectedStage.questions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
              <div className="prompt-strip" aria-label="Recurring prompts">
                {content.recurringPrompts.map((prompt) => (
                  <span key={prompt}>{prompt}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="case" className="section" aria-labelledby="case-title">
          <div className="section-heading">
            <p className="eyebrow">Ethical case</p>
            <h2 id="case-title">{content.caseStudy.title}</h2>
          </div>
          <p className="scenario">{content.caseStudy.scenario}</p>
          <fieldset className="case-options">
            <legend>{content.caseStudy.question}</legend>
            {content.caseStudy.options.map((option) => (
              <label key={option.id}>
                <input
                  type="radio"
                  name="case-study"
                  value={option.id}
                  checked={caseChoice === option.id}
                  onChange={() => {
                    setCaseChoice(option.id);
                    setExplored((current) => [...current, option.stage]);
                  }}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
          <div className="case-response" aria-live="polite">
            {selectedCaseOption ? (
              <>
                <h3>{selectedCaseOption.label}</h3>
                {["matters", "reveals", "unresolved", "affected"].map((key) => (
                  <p key={key}>
                    <strong>{content.caseStudy.responseLabels[key]}:</strong> {selectedCaseOption[key]}
                  </p>
                ))}
                <p>
                  <strong>Related lifecycle stage:</strong> {selectedCaseOption.stage}
                </p>
                <p>{content.caseStudy.perspectivePrompt}</p>
                <p className="closing-line">{content.caseStudy.closing}</p>
              </>
            ) : (
              "Select an issue to see why multiple ethical concerns can be valid at once."
            )}
          </div>
        </section>

        <ComparisonSection
          filteredRows={filteredRows}
          stageFilter={stageFilter}
          setStageFilter={setStageFilter}
          evidenceFilter={evidenceFilter}
          setEvidenceFilter={setEvidenceFilter}
        />

        <section id="pathways" className="section" aria-labelledby="pathways-title">
          <div className="section-heading">
            <p className="eyebrow">Role-specific pathways</p>
            <h2 id="pathways-title">What Different People Can Do</h2>
          </div>
          <div className="pathway-grid">
            {(selectedRoleData.length ? selectedRoleData : content.roles).map((role) => (
              <article className="pathway-card" key={role.id}>
                <h3>{role.title}</h3>
                <h4>Learning</h4>
                <ul>
                  {role.learning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h4>Possible actions</h4>
                <ul>
                  {role.actions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="responsibility">{content.sharedResponsibility}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="concepts" className="section band" aria-labelledby="concepts-title">
          <div className="section-heading">
            <p className="eyebrow">Layered content</p>
            <h2 id="concepts-title">Open the Technical Layer When You Need It</h2>
          </div>
          <div className="concept-list">
            {content.concepts.map((concept) => (
              <details key={concept.title} onToggle={(event) => event.currentTarget.open && setExplored((current) => [...current, concept.title])}>
                <summary>{concept.title}</summary>
                <div className="concept-layers">
                  {content.layerLabels.map((label) => (
                    <section key={label.key}>
                      <h3>{label.label}</h3>
                      <p>{concept[label.key]}</p>
                    </section>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section id="workers" className="section" aria-labelledby="workers-title">
          <div className="section-heading">
            <p className="eyebrow">Worker perspectives</p>
            <h2 id="workers-title">The People Behind the Data</h2>
          </div>
          <p>{content.workers.intro}</p>
          <div className="worker-grid">
            {content.workers.placeholders.map((card) => (
              <article className="worker-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <ul className="question-list">
            {content.workers.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </section>

        <section id="finish" className="section band" aria-labelledby="finish-title">
          <div className="section-heading">
            <p className="eyebrow">Completion</p>
            <h2 id="finish-title">Your Summary</h2>
          </div>
          <Summary
            roles={selectedRoleData.length ? selectedRoleData : [content.roles[0]]}
            concepts={conceptsExplored}
            onRestart={restart}
          />
        </section>

        <section id="sources" className="section" aria-labelledby="sources-title">
          <div className="section-heading">
            <p className="eyebrow">Content and source page</p>
            <h2 id="sources-title">References for Future Research</h2>
          </div>
          <p className="source-note">{content.referencesNote}</p>
          <div className="reference-list">
            {content.references.map((reference) => (
              <a key={reference.title} href={reference.url} aria-label={`${reference.title} placeholder link`}>
                {reference.title}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function ComparisonSection({
  filteredRows,
  stageFilter,
  setStageFilter,
  evidenceFilter,
  setEvidenceFilter,
}) {
  return (
    <section id="comparison" className="section band" aria-labelledby="comparison-title">
      <div className="section-heading">
        <p className="eyebrow">Evidence comparison</p>
        <h2 id="comparison-title">Compare Disclosure Without Ranking Companies</h2>
      </div>
      <p className="notice compact">{content.comparison.disclaimer}</p>
      <details className="legend">
        <summary>Evidence legend</summary>
        <div className="legend-grid">
          {content.evidenceTypes.map((type) => (
            <p key={type.name}>
              <span className="badge">{evidenceIcons[type.name]}</span>
              <strong>{type.name}</strong> {type.description}
            </p>
          ))}
        </div>
      </details>
      <div className="filters" aria-label="Comparison filters">
        <label>
          Lifecycle stage
          <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)}>
            <option>All</option>
            {content.comparison.rows.map((row) => (
              <option key={row.stage}>{row.stage}</option>
            ))}
          </select>
        </label>
        <label>
          Evidence type
          <select value={evidenceFilter} onChange={(event) => setEvidenceFilter(event.target.value)}>
            <option>All</option>
            {content.evidenceTypes.map((type) => (
              <option key={type.name}>{type.name}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="comparison-table" role="table" aria-label="Fictional developer evidence comparison">
        <div className="table-row table-head" role="row">
          <span role="columnheader">Topic</span>
          {content.comparison.developers.map((developer) => (
            <span role="columnheader" key={developer}>
              {developer}
            </span>
          ))}
        </div>
        {filteredRows.map((row) => (
          <div className="table-row" role="row" key={row.stage}>
            <span role="cell">{row.stage}</span>
            {content.comparison.developers.map((developer) => (
              <span role="cell" key={developer}>
                <span className="badge">{evidenceIcons[row.evidence[developer]]}</span>
                {row.evidence[developer]}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Summary({ roles, concepts, onRestart }) {
  const firstRole = roles[0];
  return (
    <article className="summary-card">
      <h3>Concepts you explored</h3>
      <ul>
        {concepts.map((concept) => (
          <li key={concept}>{concept}</li>
        ))}
      </ul>
      <p>
        <strong>Unresolved question:</strong> {content.summary.unresolved}
      </p>
      <p>
        <strong>Role-specific individual action:</strong> {firstRole.actions[0]}
      </p>
      <p>
        <strong>Collective or institutional action:</strong> {content.summary.collectiveAction}
      </p>
      <h3>Reflection questions</h3>
      <ul>
        {content.summary.reflections.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <div className="hero-actions">
        <a className="button secondary" href="#roles">
          Explore another role
        </a>
        <button className="button secondary" onClick={onRestart}>
          Restart
        </button>
        <a className="button secondary" href="#sources">
          View sources
        </a>
        <button className="button primary" onClick={() => window.print()}>
          Download or print summary
        </button>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
