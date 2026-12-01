import { PRIVACY_SHAPES } from "../content/shapes";
import Icon from "./Icon";
import ShapeMarker from "./ShapeMarker";

const POINTS = [
  {
    icon: "no_accounts",
    title: "No account",
    description: "There is nothing to sign up for. Todosian runs entirely on your device.",
  },
  {
    icon: "block",
    title: "No analytics",
    description: "The app has zero network permission. Nothing is tracked or reported.",
  },
  {
    icon: "cloud_off",
    title: "No built-in sync",
    description: "Use whatever sync you already trust. Todosian only touches the folder you pick.",
  },
];

export default function Privacy() {
  return (
    <section className="section privacy" id="privacy" aria-labelledby="privacy-title">
      <div className="container">
        <h2 className="section-heading" id="privacy-title">
          Offline-first, <span>privacy by design</span>
        </h2>
        <p className="section-lede">
          Todosian only accesses the folder you choose. Your data never leaves your
          device unless your own sync tool moves it.
        </p>

        <div className="privacy__grid">
          {POINTS.map((point, index) => (
            <article className="privacy-card" key={point.title}>
              <ShapeMarker shape={PRIVACY_SHAPES[index % PRIVACY_SHAPES.length]}>
                <Icon name={point.icon} />
              </ShapeMarker>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
