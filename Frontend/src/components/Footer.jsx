
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Pramod<span>.</span>
            </Link>

            <p>
              MCA Student and aspiring Frontend Developer
              passionate about creating responsive,
              user-friendly and modern web experiences.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Me</Link>
            <Link to="/skills">Skills</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-connect">
            <h3>Let's Connect</h3>

            <p>
              Looking for a motivated developer or
              interested in collaboration?
              Feel free to get in touch.
            </p>

            <Link to="/contact" className="footer-btn">
              Get in Touch ↗
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {year} Pramod Pachpute.
            All rights reserved.
          </p>

          <p>
            Made with <span>♥</span> using React
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
