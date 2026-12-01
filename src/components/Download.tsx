import { FDROID_URL, OPENAPK_URL, RELEASES_URL } from "../content/site";
import Icon from "./Icon";

export default function Download() {
  return (
    <section className="download" id="download" aria-labelledby="download-title">
      <div className="container">
        <div className="download__panel">
          <div className="download__copy">
            <h2 id="download-title">
              Ready to <span>get organized?</span>
            </h2>
            <p>
              Get the latest build from F-Droid or GitHub Releases. Todosian is free
              and open source, with no ads and no trackers.
            </p>
          </div>
          <div className="download__actions">
            <a className="btn btn-filled btn-lg" href={FDROID_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="download" />
              Get it on F-Droid
            </a>
            <a className="btn btn-outlined" href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="code" />
              GitHub Releases
            </a>
            <a className="btn btn-outlined" href={OPENAPK_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="open_in_new" />
              OpenApk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
