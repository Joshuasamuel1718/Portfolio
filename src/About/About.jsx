import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-me">
          <h2>About Me</h2>

          <p>
            I am an Electronics & Communication Engineering student who enjoys
            building backend applications and solving problems. I love working
            with Java and Spring Boot to build secure, scalable and efficient
            APIs.
          </p>
        </div>

        <div className="info">

          <div className="card">
            <p>🎓 Education</p>
            <h3>B.E ECE</h3>
            <p>PSNACET</p>
          </div>

          <div className="card">
            <p>💻 Problems Solved</p>
            <h2>290+</h2>
            <p>LeetCode</p>
          </div>

          <div className="card">
            <p>📈 CGPA</p>
            <h2>8.54</h2>
            <p>2022–2026</p>
          </div>

          <div className="card">
            <p>🚀 Focus</p>
            <h2>Backend</h2>
            <p>Development</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;