import { MARKDOWN_PLAIN, MARKDOWN_TASKS, STEPS } from "../content/site";
import { STEP_SHAPES } from "../content/shapes";
import ShapeMarker from "./ShapeMarker";

export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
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
              <ShapeMarker shape={STEP_SHAPES[index % STEP_SHAPES.length]}>
                <span className="step__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </ShapeMarker>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="markdown-demo">
          <figure className="code-block">
            <figcaption className="code-block__title">Standard checkboxes</figcaption>
            <pre><code>{MARKDOWN_PLAIN}</code></pre>
          </figure>
          <figure className="code-block">
            <figcaption className="code-block__title">
              Obsidian Tasks plugin metadata
            </figcaption>
            <pre><code>{MARKDOWN_TASKS}</code></pre>
          </figure>
        </div>
      </div>
    </section>
  );
}
