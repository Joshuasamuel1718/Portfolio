import "./Content.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <h2>Let's Connect</h2>

        <p className="contact-subtitle">
          I'm always open to discussing new opportunities, collaborations,
          or backend development projects.
        </p>

        <div className="contact-grid">

          <div className="contact-card">
            <div className="icon">📧</div>
            <h3>Email</h3>
            <p>abdjoshuasamuel@gmail.com</p>
          </div>

          <div className="contact-card">
            <div className="icon">📱</div>
            <h3>Phone</h3>
            <p>+91 7708251718</p>
          </div>

          <div className="contact-card">
            <div className="icon">📍</div>
            <h3>Location</h3>
            <p>Madurai, India</p>
          </div>

          <div className="contact-card">
            <div className="icon">💻</div>
            <h3>GitHub</h3>

            <a
              href="https://github.com/Joshuasamuel1718"
              target="_blank"
              rel="noreferrer"
            >
              github.com/Joshuasamuel1718
            </a>

          </div>

          <div className="contact-card">
            <div className="icon">💼</div>
            <h3>LinkedIn</h3>

            <a
              href="https://linkedin.com/in/joshua-samuel-t"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/joshua-samuel
            </a>

          </div>

        </div>

        <div className="footer">

          © 2026 Joshua Samuel.
          Built with React & JavaScript.

        </div>

      </div>

    </section>
  );
}

export default Contact;