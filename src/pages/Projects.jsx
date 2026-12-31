import { useEffect, useMemo, useState } from "react";
import { GITHUB_USERNAME } from "../data/portfolio";

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load repositories.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid repository response.");
        setRepos(data.filter((repo) => !repo.fork));
        setLoading(false);
      })
      .catch(() => {
        setError("Couldn't load projects. Check the GitHub username.");
        setLoading(false);
      });
  }, []);

  const languages = useMemo(
    () => ["All", ...new Set(repos.map((repo) => repo.language).filter(Boolean))],
    [repos],
  );
  const visibleRepos = filter === "All"
    ? repos
    : repos.filter((repo) => repo.language === filter);

  return (
    <section className="inner-page projects-page">
      <div className="page-heading">
        <p className="eyebrow">MY PORTFOLIO</p>
        <h1>Selected Projects</h1>
        <p>Repositories from my GitHub account.</p>
      </div>
      {loading && <p className="status-message">Loading projects...</p>}
      {error && <p className="status-message error-message">{error}</p>}
      {!loading && !error && (
        <>
          <div className="filter-tabs" aria-label="Filter projects by language">
            {languages.map((language) => (
              <button
                type="button"
                key={language}
                className={filter === language ? "active" : ""}
                onClick={() => setFilter(language)}
              >
                {language}
              </button>
            ))}
          </div>
          <div className="project-grid full">
            {visibleRepos.map((repo) => (
              <article className="repo-card" key={repo.id}>
                <div className="repo-top">
                  <span>{repo.language || "Project"}</span>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repo.name} on GitHub`}>
                    GitHub ↗
                  </a>
                </div>
                <h2>{repo.name}</h2>
                <p>{repo.description || "Details available on request."}</p>
              </article>
            ))}
          </div>
          {visibleRepos.length === 0 && (
            <p className="status-message">No public projects found for this filter.</p>
          )}
        </>
      )}
    </section>
  );
}
