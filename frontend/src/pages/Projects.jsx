import "./Projects.css";

const projects = [
  {
    type: "Java · Console Apps",
    title: "Java Console Applications Portfolio",
    description:
      "A collection of Java console applications — including Inventory Management, Library Management, Quiz System, and Tic-Tac-Toe — built to demonstrate core OOP principles and the Java Collections Framework. Each app features custom backend logic, data handling pipelines, game loop mechanics, and result evaluation systems.",
    tech: ["Java", "OOP", "Collections Framework", "Data Structures"],
    github: "https://github.com/MuhammadFaraz-SoftwareEngineer",
  },
  {
    type: "Mobile · Flutter",
    title: "Shop Smart",
    description:
      "A cross-platform e-commerce mobile application built with Flutter and Dart. Features JWT-based user authentication with bcrypt password hashing, product browsing, and a functional shopping cart. Focused on reusable widget architecture and optimized navigation flow for improved app performance and long-term maintainability.",
    tech: ["Flutter", "Dart", "Android Studio", "Node.js", "Express.js", "JWT", "bcrypt", "Authentication"],
    github: "https://github.com/MuhammadFaraz-SoftwareEngineer",
  },
  {
    type: "Full Stack · MERN",
    title: "Quirky Fruity",
    description:
      "A responsive e-commerce juice shop website with an interactive React frontend and a Node.js/Express backend. Built RESTful APIs for product and integrated frontend-backend communication through Express, and ensured consistent rendering across devices through responsive CSS design.",
    tech: ["React", "Node.js", "Express.js", "REST APIs", "JavaScript", "CSS"],
    github: "https://github.com/MuhammadFaraz-SoftwareEngineer",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <p className="section-label">What I've Built</p>
        <h2 className="section-title">
          Academic <span>Projects</span>
        </h2>
        <div className="section-divider" />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div className="project-card" key={i}>
              <div className="project-card-header">
                <span className="project-type">{project.type}</span>
                <div className="project-links">
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((t, j) => (
                  <span className="tech-tag" key={j}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
