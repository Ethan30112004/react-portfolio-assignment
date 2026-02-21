import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>

      <main>
        <div id="thanksBox" className="panel hidden mb-16"></div>

        <section className="hero">
          <h2>Hi, I'm Ethan Nguyen</h2>

          <p>
            Welcome to my portfolio website. I'm a student developer interested in web development,
            software engineering, and building clean user-friendly applications.
          </p>

          <p>
            <b>Mission Statement:</b> I aim to create simple, reliable, and accessible digital
            solutions while continuously improving my skills in JavaScript, C#, and databases.
          </p>

          {/* React Router links (KHÔNG dùng .html nữa) */}
          <Link className="btn" to="/about">
            Go to About Me
          </Link>

          <Link className="btn" to="/projects" style={{ marginLeft: 8 }}>
            View Projects
          </Link>
        </section>
      </main>
    </>
  );
}