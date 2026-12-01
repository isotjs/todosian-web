import { readFileSync, writeFileSync } from "node:fs";

const REPO = "isotjs/todosian-app";
const OUTPUT = new URL("../src/content/stats.json", import.meta.url);

if (!process.env.CI && !process.env.VERCEL) {
  console.log("Not a CI build, keeping existing stats.");
  process.exit(0);
}

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "todosian-web",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function get(path) {
  const response = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    headers,
  });
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${path}`);
  }
  return response.json();
}

const current = JSON.parse(readFileSync(OUTPUT, "utf8"));
const next = { stars: current.stars, version: current.version };

const [repoResult, releaseResult] = await Promise.allSettled([
  get(""),
  get("/releases/latest"),
]);

if (repoResult.status === "fulfilled" && repoResult.value.stargazers_count != null) {
  next.stars = repoResult.value.stargazers_count;
}
if (releaseResult.status === "fulfilled" && releaseResult.value.tag_name) {
  next.version = releaseResult.value.tag_name;
}

if (repoResult.status === "rejected" && releaseResult.status === "rejected") {
  console.warn("GitHub stats unavailable, keeping existing values.");
  console.warn(repoResult.reason);
} else {
  writeFileSync(OUTPUT, `${JSON.stringify(next, null, 2)}\n`);
}
