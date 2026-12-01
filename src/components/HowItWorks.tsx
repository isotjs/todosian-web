import { MARKDOWN_PLAIN, MARKDOWN_TASKS, STEPS } from "../content/site";
import Icon from "./Icon";

export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <span className="section-label">
          <Icon name="bolt" />
          How it works
        </span>
        <h2 className="section-heading" id="how-title">
          Three steps to <span>your todo lists</span>
        </h2>
        <p className="section-lede">
          No database, no import. Point Todosian at a folder and it works with the
          Markdown already there.
        </p>

        <div className="how__steps">
          {STEPS.map((step, index) => (
            <article className="step" key={step.title}>
              <span className="step__number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="markdown-demo">
          <div className="code-block">
            <div className="code-block__title">Standard checkboxes</div>
            <pre>{MARKDOWN_PLAIN}</pre>
          </div>
          <div className="code-block">
            <div className="code-block__title">Obsidian Tasks plugin metadata</div>
            <pre>{MARKDOWN_TASKS}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}
