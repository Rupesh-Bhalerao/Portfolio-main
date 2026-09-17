import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" id="mainNavbar">
      <div className="container">

        <a className="navbar-brand" href="#home">
          <span className="brand-highlight">R</span>upesh
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#skills">Skills</a>
            </li>
            <li className="nav-item">
  <a className="nav-link nav-link-custom" href="#experience">Experience</a>
</li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#projects">Projects</a>
            </li>
            <li className="nav-item">
  <a className="nav-link nav-link-custom" href="#certificates">
    Certificates
  </a>
</li>
            <li className="nav-item">
              <a className="nav-link nav-link-custom" href="#contact">Contact</a>
            </li>
            <li className="nav-item ms-lg-3">
              <a className="btn hire-btn" href="#contact">Hire Me</a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;