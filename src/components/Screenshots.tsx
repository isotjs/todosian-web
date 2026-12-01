import { SCREENSHOTS } from "../content/site";
import Icon from "./Icon";

export default function Screenshots() {
  return (
    <section className="section screenshots" id="screenshots" aria-labelledby="screenshots-title">
      <div className="container">
        <span className="section-label">
          <Icon name="screenshot" />
          Screenshots
        </span>
        <h2 className="section-heading" id="screenshots-title">
          A closer <span>look</span>
        </h2>

        <div className="screenshots__grid">
          {SCREENSHOTS.map((shot) => (
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              width={432}
              height={936}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
