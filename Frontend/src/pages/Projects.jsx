
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Projects.css";

// PRAMOD'S PROJECTS
const projects = [
  {
    id: 1,
    title: "Water Purifier Service Management System",
    category: "Full Stack",
    type: "Full-Stack Web Application",
    description:
      "Developed a full-stack web application using React.js, Spring Boot and MySQL. Designed and integrated RESTful APIs with a Java backend for efficient data management.",
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "REST APIs",
      "Git",
      "GitHub",
    ],
    icon: "💧",
    theme: "sky",
    github:
      "https://github.com/pramodpachpute/vaishavi-aqua-services",
    demo: "",
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    category: "Frontend",
    type: "Frontend Web Application",
    description:
      "Designed and developed a responsive personal portfolio website using React.js, JavaScript and CSS. Showcases my profile, education, technical skills, projects and contact information with a modern and user-friendly interface.",
    technologies: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "React Router",
      "EmailJS",
      "Git",
      "GitHub",
    ],
    icon: "💼",
    theme: "coral",
    github:
      "https://github.com/pramodpachpute/Pramod-Portfolio",
    demo: "",
  },
];

const categories = [
  "All Projects",
  "Frontend",
  "Backend",
  "Full Stack",
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-visual theme-${project.theme}`}>
        <div className="project-visual-top">
          <span className="project-type">{project.type}</span>
          <span className="project-visual-arrow" aria-hidden="true">
            ↗
          </span>
        </div>

        <div className="project-preview-icon" aria-hidden="true">
          {project.icon}
        </div>

        <span className="project-preview-title">
          {project.title}
        </span>

        <div className="project-preview-decoration" aria-hidden="true">
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="project-card-content">
        <span className="project-category-label">
          {project.category}
        </span>

        <h3>{project.title}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-tech-list">
          {project.technologies.map((tech) => (
            <span className="project-tech" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-github-btn"
            >
              GitHub ↗
            </a>
          ) : (
            <span className="project-link-unavailable">
              GitHub 
            </span>
          )}

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-demo-btn"
            >
              Live Demo ↗
            </a>
          ) : (
            <span className="project-demo-unavailable">
              Live Demo On Github
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <div className="projects-page">

      {/* HERO */}
      <section className="projects-hero">
        <div className="container">
          <span className="projects-eyebrow">
            MY CREATIVE WORK
          </span>

          <h1>
            Featured <span>Projects.</span>
          </h1>

          <p>
            Explore my software development work,
            including full-stack applications and
            responsive frontend projects built using
            modern web technologies.
          </p>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section className="projects-gallery">
        <div className="container">

          <div className="projects-section-heading">
            <span className="projects-section-tag">
              EXPLORE MY WORK
            </span>

            <h2>
              Things I've <span>Created.</span>
            </h2>

            <p>
              Explore my projects showcasing practical
              experience in frontend development,
              backend integration and database management.
            </p>
          </div>

          {/* FILTER BUTTONS */}
          <div
            className="project-filters"
            aria-label="Project categories"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`project-filter-btn ${
                  activeCategory === category ? "active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT CARDS */}
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>

          <p className="projects-count">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      </section>

      {/* WORK PROCESS */}
      <section className="projects-process">
        <div className="container">

          <div className="projects-section-heading">
            <span className="projects-section-tag">
              MY APPROACH
            </span>

            <h2>
              From Idea to <span>Application.</span>
            </h2>
          </div>

          <div className="projects-process-grid">

            <div className="process-card">
              <span className="process-number">01</span>
              <div className="process-icon">💡</div>
              <h3>Explore</h3>
              <p>
                Understand the problem, research ideas
                and plan the application.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">02</span>
              <div className="process-icon">🎨</div>
              <h3>Design</h3>
              <p>
                Plan application structure and create
                user-friendly interfaces.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">03</span>
              <div className="process-icon">💻</div>
              <h3>Develop</h3>
              <p>
                Build frontend components, develop
                backend APIs and integrate databases.
              </p>
            </div>

            <div className="process-card">
              <span className="process-number">04</span>
              <div className="process-icon">🚀</div>
              <h3>Improve</h3>
              <p>
                Test functionality, debug issues
                and continuously improve the application.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="projects-cta">
        <div className="container">
          <div className="projects-cta-card">

            <span className="projects-section-tag">
              HAVE SOMETHING IN MIND?
            </span>

            <h2>
              Let's Create <span>Something Great.</span>
            </h2>

            <p>
              I'm always interested in learning,
              collaborating and exploring new
              software development opportunities.
            </p>

            <Link to="/contact" className="projects-cta-btn">
              Let's Connect ↗
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Projects;
