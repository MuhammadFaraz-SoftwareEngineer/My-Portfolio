import "./Skills.css";

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "C", "C#", "Dart", "JavaScript"],
  },
  {
    title: "Web Development",
    skills: ["React", "Node.js", "Express.js", "HTML5", "CSS3", "REST APIs", "ASP.NET MVC"],
  },
  {
    title: "Mobile Development",
    skills: ["Flutter", "Dart", "Android Studio", "Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database Management",
    skills: ["MongoDB", "MySQL", "XAMPP", "Mongoose", "CRUD Operations"],
  },
  {
    title: "Testing & QA",
    skills: ["Postman", "Selenium (Basic)", "Playwright (Basic)"],
  },
  {
    title: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Visual Studio", "Android Studio"],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <p className="section-label">What I Work With</p>
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
        <div className="section-divider" />

        <div className="skills-groups">
          {skillGroups.map((group, i) => (
            <div className="skill-group" key={i}>
              <div className="skill-group-header">
                <span className="skill-group-title">{group.title}</span>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill, j) => (
                  <span className="skill-tag" key={j}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

