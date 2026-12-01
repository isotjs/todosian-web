import { FDROID_URL, OPENAPK_URL, REPO_URL } from "../content/site";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <img src="/logo.webp" alt="" width={40} height={40} />
            <span>Todosian</span>
          </div>

          <nav className="site-footer__links" aria-label="Footer">
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={FDROID_URL} target="_blank" rel="noopener noreferrer">
              F-Droid
            </a>
            <a href={OPENAPK_URL} target="_blank" rel="noopener noreferrer">
              OpenApk
            </a>
            <a href="/licenses/NOTICES.txt">Licenses</a>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <span>© {YEAR} Todosian. Licensed under GPL-3.0.</span>
          <span>
            Todosian writes to your Markdown files directly; keep a backup. Provided
            as is, without warranty. Not affiliated with or endorsed by Obsidian or
            the Obsidian Tasks plugin.
          </span>
        </div>
      </div>
    </footer>
  );
}
