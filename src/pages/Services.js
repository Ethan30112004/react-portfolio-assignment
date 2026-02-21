import Navbar from "../components/Navbar";

import service1 from "../assets/services1.jpg";
import service2 from "../assets/services2.svg";
import service3 from "../assets/services3.png";

export default function Services() {
  return (
    <>

      <main>
        <p className="panel">A few services I can offer:</p>

        <section className="grid">
          <article className="card">
            <img src={service1} alt="Web Development" />
            <div className="content">
              <h3>Web Development</h3>
              <p>Build responsive websites with HTML, CSS, and JavaScript.</p>
            </div>
          </article>

          <article className="card">
            <img src={service2} alt="Programming" />
            <div className="content">
              <h3>Programming (C# / JavaScript)</h3>
              <p>Create small apps, solve coding problems, and improve code quality.</p>
            </div>
          </article>

          <article className="card">
            <img src={service3} alt="Database & SQL" />
            <div className="content">
              <h3>Database & SQL</h3>
              <p>Design tables, write queries, and organize data for projects.</p>
            </div>
          </article>
        </section>
      </main>
    </>
  );
}