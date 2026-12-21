
import { Link } from "react-router-dom";
import profilePhoto from "../assets/pramod.png";
import "./About.css";

function About() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institute: "Indira University (SOIT), Pune",
      year: "2025 - 2027",
      score: "8.36 CGPA",
      status: "PURSUING",
      description:
        "Currently pursuing MCA, strengthening my knowledge of programming, database management, software development and modern application technologies.",
    },
    {
      degree: "Bachelor's in Computer Science",
      institute: "Indira College of Commerce and Science",
      year: "2022 - 2025",
      score: "8.42 CGPA",
      status: "COMPLETED",
      description:
        "Completed undergraduate studies with a foundation in programming, databases, computer science concepts and software development.",
    },
    {
      degree: "Higher Secondary Education",
      institute: "Sau. Anusaya Wadhokar Higher Secondary School",
      year: "",
      score: "80.17%",
      status: "COMPLETED",
      description:
        "Completed higher secondary education with a strong academic foundation.",
    },
    {
      degree: "Secondary School Education",
      institute: "Dnyandeep Vidyalay",
      year: "",
      score: "82.40%",
      status: "COMPLETED",
      description:
        "Completed secondary school education, developing essential academic and analytical skills.",
    },
  ];

  const interests = [
    {
      icon: "💻",
      title: "Frontend Development",
      description:
        "Building responsive and interactive web interfaces using React.js, JavaScript, HTML and CSS.",
    },
    {
      icon: "☕",
      title: "Java Programming",
      description:
        "Strengthening Java programming, object-oriented programming and problem-solving skills.",
    },
    {
      icon: "🗄️",
      title: "Database Management",
      description:
        "Learning SQL, MySQL, PostgreSQL and database design fundamentals.",
    },
    {
      icon: "🚀",
      title: "Continuous Learning",
      description:
        "Exploring new technologies, practising coding and improving through practical projects.",
    },
  ];

  return (
    <div className="about-page">
      {/* PAGE HEADING */}
      <section className="about-hero">
        <div className="container">
          <span className="about-eyebrow">
            GET TO KNOW ME
          </span>

          <h1>
            A little more <span>about me.</span>
          </h1>

          <p>
            My academic journey, technical interests and
            passion for learning and building modern
            software applications.
          </p>
        </div>
      </section>

      {/* PERSONAL INTRODUCTION */}
      <section className="about-story">
        <div className="container about-story-grid">
          <div className="about-portrait-area">
            <div className="about-portrait">
              <img
                src={profilePhoto}
                alt="Pramod Pachpute"
                className="about-avatar"
              />

              <div className="about-portrait-caption">
                <span>✦</span>
                Learning. Creating. Growing.
              </div>
            </div>

            <div className="about-floating-note">
              <span>✳</span>
              <div>
                <strong>Curious by nature</strong>
                <small>MCA Student & Developer</small>
              </div>
            </div>
          </div>

          <div className="about-story-content">
            <span className="about-section-tag">
              MY STORY
            </span>

            <h2>
              Hi, I'm <span>Pramod!</span>
            </h2>

            <p>
              I'm Pramod Pachpute, an MCA student at
              Indira University (SOIT), Pune. I'm
              passionate about programming, frontend
              development and building useful digital
              experiences.
            </p>

            <p>
              My academic journey includes a Bachelor's
              degree in Computer Science from Indira
              College of Commerce and Science, where
              I achieved a CGPA of 8.42. I am currently
              pursuing my Master of Computer Applications
              with a CGPA of 8.36.
            </p>

            <p>
              My technical interests include Java,
              Python, SQL, object-oriented programming,
              DBMS, React.js, HTML, CSS and JavaScript.
              I am also learning Angular and exploring
              modern application development technologies.
            </p>

            <p>
              I enjoy creating responsive web interfaces,
              understanding how applications work and
              solving programming problems. I believe
              consistent learning and practical projects
              are important for becoming a better developer.
            </p>

            <div className="about-story-actions">
              <Link to="/projects" className="about-main-btn">
                Explore My Projects ↗
              </Link>

              <Link to="/contact" className="about-text-link">
                Let's Connect →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="about-education">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-tag">
              ACADEMIC BACKGROUND
            </span>

            <h2>
              My <span>Education.</span>
            </h2>

            <p>
              My academic journey and educational achievements.
            </p>
          </div>

          <div className="education-timeline">
            {education.map((item) => (
              <div className="education-item" key={item.degree}>
                <div className="education-marker">
                  <span>🎓</span>
                </div>

                <div className="education-card">
                  <span className="education-label">
                    {item.status}
                  </span>

                  <h3>{item.degree}</h3>
                  <h4>{item.institute}</h4>

                  {item.year && <p>{item.year}</p>}

                  <p>
                    <strong>Score: {item.score}</strong>
                  </p>

                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERESTS */}
      <section className="about-interests">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-tag">
              WHAT EXCITES ME
            </span>

            <h2>
              Things I <span>Love Exploring.</span>
            </h2>

            <p>
              Technologies and areas of development
              that motivate me to keep learning.
            </p>
          </div>

          <div className="interests-grid">
            {interests.map((interest) => (
              <div className="interest-card" key={interest.title}>
                <div className="interest-icon">
                  {interest.icon}
                </div>

                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER OBJECTIVE */}
      <section className="about-career">
        <div className="container">
          <div className="career-card">
            <div className="career-decoration">
              ✳
            </div>

            <span className="about-section-tag">
              LOOKING AHEAD
            </span>

            <h2>
              My Career <span>Objective.</span>
            </h2>

            <p>
              As an MCA student interested in software
              development, my goal is to begin my
              professional journey in an entry-level
              developer or Systems Engineer role.
              I look forward to applying my programming
              knowledge, contributing to meaningful
              projects and continuously improving my
              technical and problem-solving skills.
            </p>

            <Link to="/contact" className="about-main-btn">
              Get in Touch ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
