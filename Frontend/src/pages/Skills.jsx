
import { Link } from "react-router-dom";
import "./Skills.css";

// TECHNICAL SKILLS
const skillCategories = [
  {
    id: "frontend",
    number: "01",
    icon: "🎨",
    title: "Frontend Development",
    description:
      "Creating responsive and user-friendly web interfaces using modern frontend technologies.",
    skills: [
      { name: "HTML5", symbol: "H", color: "#E76F51" },
      { name: "CSS3", symbol: "C", color: "#4188CF" },
      { name: "JavaScript", symbol: "JS", color: "#C69B26" },
      { name: "React.js", symbol: "R", color: "#2698AD" },
      { name: "Angular", symbol: "A", color: "#D47A90" },
    ],
  },
  {
    id: "backend",
    number: "02",
    icon: "⚙️",
    title: "Programming & Backend",
    description:
      "Building programming fundamentals and exploring backend development with Java and related technologies.",
    skills: [
      { name: "Java", symbol: "J", color: "#D77956" },
      { name: "Python", symbol: "PY", color: "#74A65A" },
      { name: "Spring Boot", symbol: "SB", color: "#74A65A" },
      { name: "OOP Concepts", symbol: "OOP", color: "#C47B66" },
      { name: "REST APIs", symbol: "API", color: "#9C7BC4" },
    ],
  },
  {
    id: "database",
    number: "03",
    icon: "🗄️",
    title: "Database Management",
    description:
      "Understanding relational databases, writing SQL queries and working with database operations.",
    skills: [
      { name: "SQL", symbol: "SQL", color: "#5386B6" },
      { name: "MySQL", symbol: "DB", color: "#4D94A3" },
      { name: "PostgreSQL", symbol: "PG", color: "#3975A5" },
      { name: "DBMS", symbol: "D", color: "#A27BC3" },
      { name: "CRUD Operations", symbol: "CRUD", color: "#C47B66" },
    ],
  },
  {
    id: "tools",
    number: "04",
    icon: "🛠️",
    title: "Developer Tools",
    description:
      "Using development, version control and API testing tools during application development.",
    skills: [
      { name: "IntelliJ IDEA", symbol: "IJ", color: "#388BC4" },
      { name: "VS Code", symbol: "VS", color: "#388BC4" },
      { name: "Git", symbol: "G", color: "#E77955" },
      { name: "GitHub", symbol: "GH", color: "#6C687A" },
      { name: "Postman", symbol: "PM", color: "#E98B5E" },
    ],
  },
];

// CURRENT LEARNING AREAS
const learningItems = [
  {
    icon: "☕",
    title: "Java & Spring Boot",
    description:
      "Strengthening Java programming, backend development and RESTful API implementation.",
  },
  {
    icon: "🅰️",
    title: "Angular Development",
    description:
      "Exploring Angular fundamentals, components, services and frontend application development.",
  },
  {
    icon: "🔗",
    title: "Full-Stack Integration",
    description:
      "Practising how React interfaces connect with Spring Boot APIs and relational databases.",
  },
];

function Skills() {
  return (
    <div className="skills-page">
      {/* PAGE HERO */}
      <section className="skills-hero">
        <div className="container">
          <span className="skills-eyebrow">
            MY TECHNICAL TOOLKIT
          </span>

          <h1>
            Skills & <span>Technologies.</span>
          </h1>

          <p>
            My technical knowledge, development tools and
            technologies that I use while building applications
            and growing as an MCA student and aspiring developer.
          </p>

          <div className="skills-hero-decoration" aria-hidden="true">
            <span>✦</span>
            <span>✳</span>
            <span>✧</span>
          </div>
        </div>
      </section>

      {/* SKILL CATEGORIES */}
      <section className="skills-categories-section">
        <div className="container">
          <div className="skills-section-heading">
            <span className="skills-section-tag">
              WHAT I WORK WITH
            </span>

            <h2>
              My Developer <span>Toolkit.</span>
            </h2>

            <p>
              Explore the technologies and tools I use across
              frontend development, programming, database
              management and application development.
            </p>
          </div>

          <div className="skills-category-grid">
            {skillCategories.map((category) => (
              <article
                className="skill-category-card"
                key={category.id}
              >
                <div className="skill-category-header">
                  <div className="skill-category-icon">
                    <span aria-hidden="true">
                      {category.icon}
                    </span>
                  </div>

                  <span className="skill-category-number">
                    {category.number}
                  </span>
                </div>

                <h3>{category.title}</h3>

                <p className="skill-category-description">
                  {category.description}
                </p>

                <div className="skill-badges">
                  {category.skills.map((skill) => (
                    <div
                      className="skill-badge"
                      key={skill.name}
                    >
                      <span
                        className="skill-symbol"
                        style={{ "--skill-color": skill.color }}
                        aria-hidden="true"
                      >
                        {skill.symbol}
                      </span>

                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY */}
      <section className="skills-learning-section">
        <div className="container">
          <div className="skills-section-heading">
            <span className="skills-section-tag">
              ALWAYS IMPROVING
            </span>

            <h2>
              Currently <span>Exploring.</span>
            </h2>

            <p>
              Continuous learning is an important part of my
              development journey. These are the areas I am
              currently focusing on.
            </p>
          </div>

          <div className="skills-learning-grid">
            {learningItems.map((item) => (
              <article
                className="skills-learning-card"
                key={item.title}
              >
                <div className="learning-icon" aria-hidden="true">
                  {item.icon}
                </div>

                <div className="learning-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="learning-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONAL APPROACH */}
      <section className="skills-approach-section">
        <div className="container skills-approach-grid">
          <div className="skills-approach-visual">
            <div className="skills-code-card">
              <div className="code-card-header">
                <span></span>
                <span></span>
                <span></span>
                <small>developer.js</small>
              </div>

              <div className="code-card-body">
                <div>
                  <span className="code-purple">const</span>
                  {" developer = {"}
                </div>

                <div className="code-indent">
                  name: <span className="code-green">"Pramod"</span>,
                </div>

                <div className="code-indent">
                  role: <span className="code-green">"MCA Student"</span>,
                </div>

                <div className="code-indent">
                  skills: <span className="code-green">"Java & React"</span>,
                </div>

                <div className="code-indent">
                  mindset: <span className="code-green">"Keep Learning"</span>,
                </div>

                <div>{"};"}</div>

                <div className="code-spacer"></div>

                <div>
                  <span className="code-purple">const</span>
                  {" goal = "}
                  <span className="code-green">"Build & Grow"</span>;
                </div>
              </div>
            </div>

            <span
              className="approach-sparkle sparkle-a"
              aria-hidden="true"
            >
              ✳
            </span>

            <span
              className="approach-sparkle sparkle-b"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>

          <div className="skills-approach-content">
            <span className="skills-section-tag">
              BEYOND THE CODE
            </span>

            <h2>
              Learning by <span>Building.</span>
            </h2>

            <p>
              I enjoy turning technical concepts into practical
              applications. Working on projects helps me understand
              how frontend, backend and database technologies
              work together.
            </p>

            <p>
              My focus is on strengthening programming logic,
              writing cleaner code, developing REST APIs and
              growing as a full-stack developer.
            </p>

            <Link to="/projects" className="skills-project-link">
              Explore My Projects
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="skills-cta-section">
        <div className="container">
          <div className="skills-cta-card">
            <span className="skills-section-tag">
              LET'S BUILD SOMETHING
            </span>

            <h2>
              Have an idea? <span>Let's connect.</span>
            </h2>

            <p>
              I'm excited to learn, collaborate and explore
              opportunities in software development.
            </p>

            <Link to="/contact" className="skills-cta-button">
              Get in Touch ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Skills;
