import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: "SmartShop – Online Shopping Recommendation System",
    description:
      "A full-stack e-commerce platform supporting product browsing, shopping cart, order management and secure user authentication. Integrated Spring Security with role-based authorization and OTP-based password recovery.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    technologies: [
      "Java",
      "Spring MVC",
      "Spring Security",
      "JSP",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript"
    ],
    github: "#",
    live: "https://logicmyst.in",
  },

  {
    id: 2,
    title: "Disease Prediction System",
    description:
      "A machine learning-based web application that predicts diseases from user-selected symptoms. Integrated the Weka library using the Naive Bayes algorithm and provided separate Admin and User dashboards.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    technologies: [
      "Java",
      "JSP",
      "Servlets",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "Bootstrap",
      "Weka",
      "Maven",
      "Apache Tomcat"
    ],
    github: "#",
    live: "#",
  },
];

const techColors = {
  "Java": "#f89820",
  "Spring MVC": "#6DB33F",
  "Spring Security": "#6DB33F",
  "JSP": "#f89820",
  "JDBC": "#4479A1",
  "MySQL": "#4479A1",
  "HTML": "#E34F26",
  "CSS": "#1572B6",
  "Bootstrap": "#7952B3",
  "JavaScript": "#F7DF1E",
  "Servlets": "#f89820",
  "Weka": "#6c63ff",
  "Maven": "#C71A36",
  "Apache Tomcat": "#F8DC75",
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">

        {/* Title */}
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">My Projects</h2>
            <p className="section-subtitle">Some of my recent work</p>
          </div>
        </div>

        {/* Project Cards */}
        <div className="row justify-content-center">
          {projects.map((project) => (
            <div className="col-md-6 mb-4" key={project.id}>
              <div className="project-card">

                {/* Image */}
                <div className="project-img-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />

                  {/* Overlay Links */}
                  <div className="project-overlay">
                    <a
                      href={project.github}
                      className="overlay-btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub /> GitHub
                    </a>

                    <a
                      href={project.live}
                      className="overlay-btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="project-content">
                  <h5 className="project-title">{project.title}</h5>

                  <p className="project-desc">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="project-tags">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="tech-tag"
                        style={{
                          borderColor:
                            techColors[tech] || '#6c63ff',
                          color:
                            techColors[tech] || '#6c63ff'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;