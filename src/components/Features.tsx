import { FEATURES } from "../content/site";
import Icon from "./Icon";

export default function Features() {
  return (
    <section className="section features" id="features" aria-labelledby="features-title">
      <div className="container">
        <span className="section-label">
          <Icon name="tune" />
          Features
        </span>
        <h2 className="section-heading" id="features-title">
          Built for your <span>Markdown</span> workflow
        </h2>
        <p className="section-lede">
          Everything works on plain text files. Your todos stay readable in any
          editor, and Todosian only changes the lines you touch.
        </p>

        <div className="features__grid">
          {FEATURES.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-card__icon">
                <Icon name={feature.icon} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
