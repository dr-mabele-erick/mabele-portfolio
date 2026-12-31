import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { GITHUB_USERNAME, projects } from "../data/portfolio";

export default function Home() {
  const [repoCount, setRepoCount] = useState("...");

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load projects.");
        return response.json();
      })
      .then((repos) => {
        if (!Array.isArray(repos)) throw new Error("Invalid repository response.");
        setRepoCount(String(repos.filter((repo) => !repo.fork).length));
      })
      .catch(() => setRepoCount("Available on request"));
  }, []);

  return (
    <>
      <section className="home-hero">
        <div className="home-copy">
          <p className="eyebrow">Hello, I'm</p>
          <h1>Erick Mabele</h1>
          <h2>Full stack developer</h2>
          <p>I build useful web applications and practical digital tools in Kenya.</p>
          <div className="hero-actions">
            <Link className="button" to="/projects">View my work <span>→</span></Link>
            <Link className="outline-button" to="/contact">Contact me <span>✉</span></Link>
          </div>
        </div>
        <div className="portrait">
          <div className="portrait-frame" />
          <img
            src="/erick-mabele.jpeg"
            alt="Erick Mabele"
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling?.classList.add("show");
            }}
          />
          <span className="photo-fallback" aria-label="Erick Mabele">EM</span>
        </div>
      </section>

      <section className="stats-row" aria-label="Career statistics">
        <div><strong>2</strong><span>Hackathon wins</span></div>
        <div><strong>2</strong><span>Certifications in progress</span></div>
        <div><strong>1</strong><span>General secretary role</span></div>
        <div><strong>{repoCount}</strong><span>Projects</span></div>
      </section>

      <section className="featured">
        <div className="section-heading">
          <div><p className="eyebrow">FEATURED WORK</p><h2>Selected Projects</h2></div>
          <Link to="/projects">View all projects <span>→</span></Link>
        </div>
        <div className="project-grid three">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="featured-mark">Featured project</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-strip">
        <div>
          <p className="eyebrow">AVAILABLE FOR WORK</p>
          <h2>Have a project in mind?</h2>
        </div>
        <Link className="button" to="/contact">Let's talk <span>→</span></Link>
        <div className="social-links" aria-label="Social links">
          <a href="#" aria-label="LinkedIn">in</a>
          <a href="#" aria-label="GitHub">GH</a>
          <a href="#" aria-label="Twitter">X</a>
        </div>
      </section>
    </>
  );
}
