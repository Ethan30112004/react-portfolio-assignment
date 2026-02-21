import Navbar from "../components/Navbar";
import profile from "../assets/profileImg.jpg"; // nhớ file này phải nằm ở src/assets/

export default function About() {
  return (
    <>

      <main>
        <section className="aboutWrap">
          <img className="profileImg" src={profile} alt="Profile photo" />

          <div className="panel">
            <h2>Legal Name: Ethan Nguyen</h2>

            <p>
              I am a student developer passionate about software engineering and web development.
              I enjoy building responsive websites, writing clean code, and improving user experience.
            </p>

            <p>
              Currently, I am developing my skills in JavaScript, C#, databases, and requirement analysis.
            </p>

            <p>
              <b>Resume (PDF):</b>{" "}
              <a href="/resume.pdf" download className="btn">
                Download Resume
              </a>
              
            </p>
          </div>
        </section>
      </main>
    </>
  );
}