import "./About.css";
export default function About() {
  const facts = [
    {
      label: "Education",
      value: "Bachelor's in Software Engineering (In Progress)",
    },
    {
      label: "Focus",
      value: "Full-Stack Web & Mobile Application Development",
    },
    {
      label: "Location",
      value: "Karachi, Pakistan",
    },
    {
      label: "Goal",
      value: "Software Engineering Internship — applying skills to real-world projects",
    },
    {
      label: "Email",
      value: "faraz2122004@gmail.com",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        <p className="section-label">Who I Am</p>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        <div className="section-divider" />

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm <strong>Muhammad Faraz Khan</strong>, a Software Engineering student
              passionate about building clean, scalable, and impactful software. My work spans
              full-stack web development with the MERN stack and cross-platform mobile apps
              with Flutter and Dart.
            </p>
            <p>
              My technical foundation includes a strong grasp of{" "}
              <strong>Object-Oriented Programming</strong>,{" "}
              <strong>Data Structures & Algorithms</strong>, and{" "}
              <strong>REST API design</strong> — skills I apply to every project I build,
              from console applications to production-ready web platforms.
            </p>
            <p>
              I thrive in environments where I can solve real problems through code. I'm
              actively seeking a <strong>Software Engineering Internship</strong> where I
              can contribute meaningfully, learn from experienced engineers, and grow as a
              developer.
            </p>
            <p>
              Outside of coding, I enjoy exploring new technologies, contributing to
              academic projects, and sharpening my problem-solving skills through
              algorithmic challenges.
            </p>

            <div style={{ marginTop: "32px" }}>
              <a
                className="btn-primary"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Let's Connect
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="about-facts">
            {facts.map((f, i) => (
              <div className="about-fact" key={i}>
                <div className="about-fact-content">
                  <h4>{f.label}</h4>
                  <p>{f.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
