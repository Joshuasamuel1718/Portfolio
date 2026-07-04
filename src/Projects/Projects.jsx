import "./Projects.css";

import retroswap from "../assets/retro.png";
import amazon from "../assets/amazon.png";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <h2 className="section-title">
          💼 Projects
        </h2>

        {/* ================= Project 1 ================= */}

        <div className="project-card">

          <div className="project-image">

            <img
              src={retroswap}
              alt="RetroSwap"
            />

          </div>

          <div className="project-details">

            <h3>RetroSwap</h3>

            <p className="project-stack">
              Spring Boot, MySQL, JavaScript
            </p>

            <p className="project-desc">
              Full stack marketplace platform to buy
              and sell second-hand products.
            </p>

            <ul className="project-features">

              <li>
                <span>✔</span>
                User Authentication (Register/Login)
              </li>

              <li>
                <span>✔</span>
                Product CRUD Operations
              </li>

              <li>
                <span>✔</span>
                Shopping Cart Functionality
              </li>

              <li>
                <span>✔</span>
                REST APIs with Spring Boot
              </li>

              <li>
                <span>✔</span>
                MySQL Database Integration
              </li>

            </ul>

            <div className="project-buttons">

              <a
                href="https://github.com/Joshuasamuel1718/RetroSwap"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

             

            </div>

          </div>

        </div>

        {/* ================= Project 2 ================= */}

        <div className="project-card">

          <div className="project-image">

            <img
              src={amazon}
              alt="Amazon Clone"
            />

          </div>

          <div className="project-details">

            <h3>Amazon Clone</h3>

            <p className="project-stack">
              JavaScript
            </p>

            <p className="project-desc">
              Mini Amazon-style cart system with
              dynamic UI and core functionalities.
            </p>

            <ul className="project-features">

              <li>
                <span>✔</span>
                Add / Remove Items
              </li>

              <li>
                <span>✔</span>
                Quantity Update
              </li>

              <li>
                <span>✔</span>
                Dynamic Price Calculation
              </li>

              <li>
                <span>✔</span>
                MVC-style Architecture
              </li>

              <li>
                <span>✔</span>
                DOM Manipulation & Events
               
              </li>

            </ul>

            <div className="project-buttons">

              <a
                href=" https://github.com/Joshuasamuel1718/javascript-amazon-project-main"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;