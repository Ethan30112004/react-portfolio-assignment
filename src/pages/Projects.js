import Navbar from "../components/Navbar";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png"; // nếu file bạn tên dài, đổi lại tên ngắn cho dễ

export default function Projects() {
  return (
    <>

      <main>
        <p className="panel">
          Here are three projects I would like to highlight. (Replace images/text with your real projects.)
        </p>

        <section className="grid">
          <article className="card">
            <img src={project1} alt="Automatic Timetable System" />
            <div className="content">
              <h3>Automatic Timetable System</h3>
              <span className="tag">Requirements</span>
              <p><b>Role:</b> Wrote use cases, functional requirements, and stakeholder analysis.</p>
              <p><b>Outcome:</b> Produced clear documentation for scheduling logic and user flows.</p>
            </div>
          </article>

          <article className="card">
            <img src={project2} alt="Personal Portfolio Website" />
            <div className="content">
              <h3>Personal Portfolio Website</h3>
              <span className="tag">Web Dev</span>
              <p><b>Role:</b> Built a 5-page responsive website using HTML/CSS/JS.</p>
              <p><b>Outcome:</b> Deployed online with GitHub version control best practices.</p>
            </div>
          </article>

          <article className="card">
            <img src={project3} alt="Book Ordering App (C#)" />
            <div className="content">
              <h3>Book Ordering App (C#)</h3>
              <span className="tag">C#</span>
              <p><b>Role:</b> Implemented UI and business logic using classes and events.</p>
              <p><b>Outcome:</b> Users can select items, calculate totals, and view order summary.</p>
            </div>
          </article>
        </section>
      </main>
    </>
  );
}