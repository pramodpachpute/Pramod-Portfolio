
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container">

        {/* Logo */}
        <Link
          to="/"
          className="nav-logo"
          onClick={closeMenu}
        >
          Pramod<span>.</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={menuOpen ? "bar bar1 active" : "bar"} />
          <span className={menuOpen ? "bar bar2 active" : "bar"} />
          <span className={menuOpen ? "bar bar3 active" : "bar"} />
        </button>

        {/* Navigation Links */}
        <div
          id="primary-navigation"
          className={`nav-menu ${menuOpen ? "show" : ""}`}
        >
          <div className="nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="nav-contact-btn"
          >
            Let's Talk <span aria-hidden="true">↗</span>
          </NavLink>
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
