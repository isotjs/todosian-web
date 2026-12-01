import { FDROID_URL, REPO_URL } from "../content/site";
import stats from "../content/stats.json";
import Icon from "./Icon";

const compactNumber = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function Hero() {
  const stars = stats.stars == null ? "—" : compactNumber.format(stats.stars);
  const version = stats.version ?? "Latest";

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__content">
          <h1 id="hero-title">
            Your todos, <span>in your vault</span>
          </h1>
          <p className="hero__lede">
            Todosian manages todo lists stored as Markdown files inside your Obsidian
            vault. It reads and writes the files directly. No account, no import, no
            sync.
          </p>
          <div className="hero__actions">
            <a className="btn btn-filled btn-lg" href={FDROID_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="download" />
              Download on F-Droid
            </a>
            <a className="btn btn-outlined btn-lg" href={REPO_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="code" />
              View source
            </a>
          </div>
          <dl className="hero__stats" aria-label="Todosian repository statistics">
            <div>
              <dt>License</dt>
              <dd>Apache-2.0</dd>
            </div>
            <div>
              <dt>Stars</dt>
              <dd>{stars}</dd>
            </div>
            <div>
              <dt>Latest</dt>
              <dd>{version}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
