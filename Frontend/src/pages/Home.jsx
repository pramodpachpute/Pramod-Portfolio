
import { Link } from "react-router-dom";
import profilePhoto from "../assets/pramod.png";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-container">

          {/* LEFT CONTENT */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="status-dot"></span>
              Welcome to my portfolio
            </div>

            <p className="hero-greeting">
              Hello there! <span aria-hidden="true">👋</span> I'm
            </p>

            <h1 className="hero-title">
              Pramod
              <span> Pachpute.</span>
            </h1>

            <div className="hero-role">
              <span className="role-line"></span>
              <h2>MCA Student | Java Full-Stack Developer</h2>
            </div>

            <p className="hero-description">
              I'm Pramod Pachpute, an MCA student at
              Indira University, passionate about software
              development and creating meaningful digital
              solutions.
            </p>

            <p className="hero-description-secondary">
              Skilled in Java, Spring Boot, React.js,
              Angular, MySQL and REST APIs. I enjoy
              building practical applications and
              continuously improving my development skills.
            </p>

            <div className="hero-actions">
              <Link
                to="/projects"
                className="hero-primary-btn"
              >
                Explore My Work
                <span aria-hidden="true">↗</span>
              </Link>

              <Link
                to="/contact"
                className="hero-outline-btn"
              >
                Let's Connect
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="hero-bottom-info">
              <span className="info-icon" aria-hidden="true">
                ✦
              </span>
              <p>
                Open to learning, collaboration
                and new opportunities.
              </p>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="hero-visual">
            <div className="hero-visual-inner">

              <div className="hero-orbit orbit-one"></div>
              <div className="hero-orbit orbit-two"></div>

              <div className="hero-profile-card">
                <div className="hero-profile-inner">

                  {/* YOUR PROFILE PHOTO */}
                  <div className="hero-avatar">
                    <img
                      src={profilePhoto}
                      alt="Pramod Pachpute - MCA Student and Java Full-Stack Developer"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center top",
                        borderRadius: "inherit",
                        display: "block"
                      }}
                    />
                  </div>

                  <div className="profile-caption">
                    <span className="caption-dot"></span>
                    Passionate Developer. Problem Solver.
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-top">
                <span className="floating-icon">✦</span>
                <div>
                  <strong>Creative Thinker</strong>
                  <small>Ideas into reality</small>
                </div>
              </div>

              <div className="floating-card floating-card-bottom">
                <span className="floating-icon code-icon">
                  {"</>"}
                </span>
                <div>
                  <strong>Code & Create</strong>
                  <small>Building with passion</small>
                </div>
              </div>

              <span className="decor-star star-one">✳</span>
              <span className="decor-star star-two">✦</span>
              <span className="decor-star star-three">✧</span>

            </div>
          </div>

        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="home-intro-strip">
        <div className="container intro-strip-inner">

          <div className="intro-strip-item">
            <span>01</span>
            <p>MCA Student</p>
          </div>

          <div className="intro-strip-divider"></div>

          <div className="intro-strip-item">
            <span>02</span>
            <p>Java Full-Stack Developer</p>
          </div>

          <div className="intro-strip-divider"></div>

          <div className="intro-strip-item">
            <span>03</span>
            <p>Always Learning & Growing</p>
          </div>

        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about-preview">
        <div className="container about-preview-inner">

          <div>
            <span className="home-section-label">
              A LITTLE ABOUT ME
            </span>

            <h2>
              Curious mind.
              <br />
              <span>Creative solutions.</span>
            </h2>
          </div>

          <div className="about-preview-text">
            <p>
              I am passionate about building software
              applications using Java, Spring Boot and
              modern frontend technologies. I enjoy
              solving problems, learning new technologies
              and developing real-world projects.
            </p>

            <Link to="/about" className="about-preview-link">
              More About Me
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;
