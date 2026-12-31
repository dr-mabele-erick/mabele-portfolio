export default function About() {
  return (
    <section className="inner-page about-page">
      <div className="page-heading">
        <p className="eyebrow">ABOUT ME</p>
        <h1>About Erick Mabele</h1>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          <p>
            I study Education Arts, majoring in History and Kiswahili, at
            Kibabii University. Alongside my studies, I teach myself computer
            science and data science.
          </p>
          <p>
            I won the Kibabii University Hackathon twice with Wilson Ndambuki.
            I was ranked best among student teachers at Moi Girls High School
            Kamusinga and serve as General Secretary of the Kibabii University
            Christian Union.
          </p>
          <div className="facts">
            <span><i>▣</i> 2 hackathon wins</span>
            <span><i>AI</i> Computer science and data science</span>
            <span><i>GS</i> General Secretary, KIBUCU</span>
            <span><i>★</i> Best student teacher in Kamusinga</span>
          </div>
          <a className="button" href="/cv.pdf" download>Download CV <span>↓</span></a>
        </div>
        <aside className="details">
          <div><span>⌖</span><p><b>Location</b><small>Kenya</small></p></div>
          <div><span>◎</span><p><b>Languages</b><small>English, Kiswahili</small></p></div>
          <div><span>ED</span><p><b>Education</b><small>Education Arts, Kibabii University</small></p></div>
        </aside>
      </div>
      <div className="about-extra">
        <div>
          <p className="eyebrow">ACHIEVEMENTS</p>
          <ul>
            <li>Won the Kibabii University Hackathon twice with Wilson Ndambuki.</li>
            <li>Ranked best among student teachers at Moi Girls High School Kamusinga.</li>
            <li>General Secretary of the Kibabii University Christian Union.</li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">CERTIFICATIONS IN PROGRESS</p>
          <ul>
            <li>Harvard Online Data Science and Analytics.</li>
            <li>HP LIFE Data Science and Analytics.</li>
          </ul>
        </div>
      </div>
      <div className="skills-strip">
        <p className="eyebrow">SKILLS</p>
        <div>
          {["HTML", "CSS", "JavaScript", "React", "PHP", "Laravel", "MySQL", "Python", "Node.js", "Flask", "Git"].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <section className="testimonials-placeholder" aria-label="Testimonials placeholder">
        <p className="eyebrow">TESTIMONIALS</p>
        <h2>Testimonials will be added here.</h2>
      </section>
    </section>
  );
}
