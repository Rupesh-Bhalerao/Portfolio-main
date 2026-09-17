import React from 'react';
import {
  FaJava,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode
} from 'react-icons/fa';

import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiJavascript,
  SiHtml5
} from 'react-icons/si';

import { DiEclipse } from 'react-icons/di';

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">

        {/* Title */}
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">Technical Skills</h2>
          </div>
        </div>

        {/* Backend */}
        <div className="row mb-5">
          <div className="col-12 mb-3">
            <h4 className="skills-category">Backend</h4>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaJava />
              <p>Java</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <SiSpringboot />
              <p>Spring Boot</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>Spring MVC</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <SiHibernate />
              <p>Hibernate</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>JDBC</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>Servlets</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>REST APIs</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>Microservices</p>
            </div>
          </div>
        </div>

        {/* Frontend */}
        <div className="row mb-5">
          <div className="col-12 mb-3">
            <h4 className="skills-category">Frontend</h4>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <SiHtml5 />
              <p>HTML5</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaCode />
              <p>CSS3</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaBootstrap />
              <p>Bootstrap</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <SiJavascript />
              <p>JavaScript</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaCode />
              <p>JSP</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaCode />
              <p>React.js (Basics)</p>
            </div>
          </div>
        </div>

        {/* Database */}
        <div className="row mb-5">
          <div className="col-12 mb-3">
            <h4 className="skills-category">Database</h4>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <SiMysql />
              <p>MySQL</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>JPA</p>
            </div>
          </div>
        </div>

        {/* Tools */}
        <div className="row">
          <div className="col-12 mb-3">
            <h4 className="skills-category">Tools & Platforms</h4>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaGitAlt />
              <p>Git</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaGithub />
              <p>GitHub</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <DiEclipse />
              <p>Eclipse IDE</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>IntelliJ IDEA</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaCode />
              <p>VS Code</p>
            </div>
          </div>

          <div className="col-6 col-md-3 mb-4">
            <div className="skill-card">
              <FaDatabase />
              <p>Maven</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;