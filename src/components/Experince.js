import React from 'react';
import {
  FaBriefcase,
  FaCalendarAlt,
  FaBuilding,
  FaCode,
  FaUsers,
  FaGlobe,
  FaJava
} from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">

        {/* Title */}
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="section-title">Experience</h2>
            <p className="section-subtitle">My professional journey so far</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="row justify-content-center">
          <div className="col-md-10">
            <div className="timeline">

              {/* G-soft Solutions */}
              <div className="timeline-card">

                {/* Dot */}
                <div className="timeline-dot">
                  <FaBriefcase />
                </div>

                {/* Content */}
                <div className="timeline-content">

                  {/* Header */}
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-role">Software Developer Intern</h4>
                      <p className="timeline-company">
                        <FaBuilding /> G-soft Solutions Pvt Ltd, Pune
                      </p>
                    </div>

                    <span className="timeline-duration">
                      <FaCalendarAlt /> Aug 2025 - Aug 2026
                    </span>
                  </div>

                  {/* Points */}
                  <ul className="timeline-points">
                    <li>
                      <FaJava />
                      Engineered a full-stack e-commerce application
                      (SmartShop) using Java, Spring MVC, JSP, JDBC,
                      MySQL, HTML, CSS, Bootstrap, and JavaScript.
                    </li>

                    <li>
                      <FaCode />
                      Integrated Spring Security with role-based
                      authentication and OTP-based password recovery
                      using Gmail SMTP.
                    </li>

                    <li>
                      <FaGlobe />
                      Designed and optimized 10+ MySQL database tables
                      for users, products, orders, and transactions.
                    </li>

                    <li>
                      <FaUsers />
                      Built responsive web interfaces for 15+ application
                      pages for desktop and mobile devices.
                    </li>
                  </ul>

                  {/* Tags */}
                  <div className="timeline-tags">
                    <span>Java</span>
                    <span>Spring MVC</span>
                    <span>Spring Security</span>
                    <span>JSP</span>
                    <span>JDBC</span>
                    <span>MySQL</span>
                    <span>Bootstrap</span>
                    <span>JavaScript</span>
                  </div>

                </div>
              </div>


              {/* Humming Byte Technologies */}
              <div className="timeline-card">

                {/* Dot */}
                <div className="timeline-dot">
                  <FaBriefcase />
                </div>

                {/* Content */}
                <div className="timeline-content">

                  {/* Header */}
                  <div className="timeline-header">
                    <div>
                      <h4 className="timeline-role">Software Developer Intern</h4>
                      <p className="timeline-company">
                        <FaBuilding /> Humming Byte Technologies Pvt. Ltd., Nashik
                      </p>
                    </div>

                    <span className="timeline-duration">
                      <FaCalendarAlt /> Oct 2023 - Jun 2024
                    </span>
                  </div>

                  {/* Points */}
                  <ul className="timeline-points">
                    <li>
                      <FaCode />
                      Developed frontend components using HTML5, CSS3,
                      Bootstrap, and JavaScript to deliver responsive
                      and user-friendly web pages.
                    </li>

                    <li>
                      <FaGlobe />
                      Developed multiple mini-projects including form
                      validation, CRUD-based applications, and responsive
                      web interfaces.
                    </li>

                    <li>
                      <FaJava />
                      Implemented backend application logic and database
                      connectivity using Core Java, JDBC, Servlets,
                      and MVC design principles.
                    </li>

                    <li>
                      <FaUsers />
                      Executed MySQL database tasks including tables,
                      SQL queries, CRUD operations, joins, and subqueries.
                    </li>
                  </ul>

                  {/* Tags */}
                  <div className="timeline-tags">
                    <span>Core Java</span>
                    <span>JDBC</span>
                    <span>Servlets</span>
                    <span>MySQL</span>
                    <span>HTML5</span>
                    <span>CSS3</span>
                    <span>Bootstrap</span>
                    <span>JavaScript</span>
                    <span>MVC</span>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;