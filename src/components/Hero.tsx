import { useEffect, useState } from "react";
import { FDROID_URL, REPO_URL } from "../content/site";
import Icon from "./Icon";

const compactNumber = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

type Stats = {
  stars: string;
  version: string;
};

export default function Hero() {
  const [stats, setStats] = useState<Stats>({ stars: "—", version: "Latest" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [repoResult, releaseResult] = await Promise.allSettled([
        fetch("https://api.github.com/repos/isotjs/todosian-app").then(
          (response) => {
            if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
            return response.json() as Promise<{ stargazers_count?: number }>;
          },
        ),
        fetch("https://api.github.com/repos/isotjs/todosian-app/releases/latest").then(
          (response) => {
            if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
            return response.json() as Promise<{ tag_name?: string }>;
          },
        ),
      ]);

      if (cancelled) return;

      const next: Stats = { stars: "—", version: "Latest" };
      if (repoResult.status === "fulfilled" && repoResult.value.stargazers_count != null) {
        next.stars = compactNumber.format(repoResult.value.stargazers_count);
      }
      if (releaseResult.status === "fulfilled" && releaseResult.value.tag_name) {
        next.version = releaseResult.value.tag_name;
      }
      setStats(next);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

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
              <dd>{stats.stars}</dd>
            </div>
            <div>
              <dt>Latest</dt>
              <dd>{stats.version}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
