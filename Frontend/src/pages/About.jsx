
import { Link } from "react-router-dom";
import profilePhoto from "../assets/pramod.png";
import "./About.css";

function About() {

  // PRAMOD'S EDUCATION DETAILS
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institute: "Indira University (SOIT), Pune",
      year: "2025 - 2027",
      cgpa: "8.36",
      status: "PURSUING",
      description:
        "Currently pursuing MCA, developing advanced knowledge in Java programming, database management, software development, backend technologies and full-stack application development.",
    },
    {
      degree: "Bachelor's in Computer Science",
      institute: "Indira College of Commerce and Science",
      year: "2022 - 2025",
      cgpa: "8.42",
      status: "COMPLETED",
      description:
        "Completed my Bachelor's degree in Computer Science, building a strong foundation in programming, computer science concepts, databases and software development.",
    },
    {
      degree: "Higher Secondary Education",
      institute: "Sau. Anusaya Wadhokar Higher Secondary School",
      year: "",
      cgpa: "80.17%",
      status: "COMPLETED",
      description:
        "Completed higher secondary education with a strong academic foundation.",
    },
    {
      degree: "Secondary School Education",
      institute: "Dnyandeep Vidyalay",
      year: "",
      cgpa: "82.40%",
      status: "COMPLETED",
      description:
        "Completed secondary school education, developing essential academic and analytical skills.",
    },
  ];

  // TECHNICAL INTERESTS
  const interests = [
    {
      icon: "💻",
      title: "Full-Stack Development",
      description:
        "Building responsive web applications using React.js, Java and Spring Boot.",
    },
    {
      icon: "☕",
      title: "Java Development",
      description:
        "Developing backend applications using Java, OOP concepts and Spring Boot.",
    },
    {
      icon: "🗄️",
      title: "Database Management",
      description:
        "Working with MySQL, PostgreSQL, SQL queries and database integration.",
    },
    {
      icon: "🚀",
      title: "Continuous Learning",
      description:
        "Exploring new technologies, solving coding problems and improving through practical projects.",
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
            My background, education, technical interests
            and journey towards becoming a professional
            software developer.
          </p>
        </div>
      </section>

      {/* PERSONAL INTRODUCTION */}
      <section className="about-story">
        <div className="container about-story-grid">

          <div className="about-portrait-area">
            <div className="about-portrait">

              {/* PROFILE PHOTOGRAPH */}
              <img
                src={profilePhoto}
                alt="Pramod Ajinath Pachpute"
                className="about-avatar"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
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
                <small>Java Developer Aspirant</small>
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
              I'm Pramod Ajinath Pachpute, an MCA student
              at Indira University (SOIT), Pune. I'm
              passionate about Java development,
              software engineering and building
              meaningful applications.
            </p>

            <p>
              I completed my Bachelor's in Computer
              Science from Indira College of Commerce
              and Science with a CGPA of 8.42.
              Currently, I'm pursuing my Master of
              Computer Applications with a CGPA of 8.36.
            </p>

            <p>
              My technical skills include Java, Python,
              SQL, OOP, DBMS, Spring Boot and RESTful
              APIs. I also have knowledge of React.js,
              Angular, MySQL, PostgreSQL, Git and GitHub.
            </p>

            <p>
              I have hands-on experience in backend
              and full-stack development, CRUD operations,
              database integration and API testing using
              Postman. I enjoy solving problems and
              learning new technologies through practical
              projects.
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
              My academic journey and educational
              achievements.
            </p>
          </div>

          <div className="education-timeline">
            {education.map((item, index) => (
              <div className="education-item" key={index}>
                <div className="education-marker">
                  <span>🎓</span>
                </div>

                <div className="education-card">
                  <span className="education-label">
                    {item.status}
                  </span>

                  <h3>{item.degree}</h3>

                  <h4>{item.institute}</h4>

                  {item.year && (
                    <p>{item.year}</p>
                  )}

                  <p>
                    <strong>Score: {item.cgpa}</strong>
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
              Technologies and areas of software
              development that inspire me.
            </p>
          </div>

          <div className="interests-grid">
            {interests.map((interest, index) => (
              <div className="interest-card" key={index}>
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
              As an MCA student skilled in Java, SQL,
              OOP, DBMS, Spring Boot and RESTful APIs,
              my goal is to secure an entry-level
              Systems Engineer role. I aim to contribute
              to software development and system
              operations while continuously improving
              my technical and problem-solving skills.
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
