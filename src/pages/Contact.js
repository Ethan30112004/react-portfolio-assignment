import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Contact() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    contactNumber: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Captured form:", form); // capture info (đúng rubric)
    navigate("/"); // redirect về Home
  }

  return (
    <>

      <main>
        <section className="contactWrap">
          <div className="panel">
            <h2>Contact Information</h2>
            <p>
              <b>Email:</b>{" "}
              <a href="mailto:mnguy183@my.centennialcollege.ca">mnguy183@my.centennialcollege.ca</a>
            </p>
            <p>
              <b>Phone:</b>{" "}
              <a href="tel:+16478984428">647-898-4428</a>
            </p>
            <p>
              <b>GitHub:</b>{" "}
              <a
                href="https://github.com/Ethan30112004"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Ethan30112004
              </a>
            </p>
            <p>
              <b>Location:</b> Toronto, ON
            </p>
          </div>

          <div className="panel">
            <h2>Send me a message</h2>

            <form className="contactForm" onSubmit={handleSubmit}>
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                required
              />

              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                required
              />

              <label htmlFor="contactNumber">Contact Number</label>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                value={form.contactNumber}
                onChange={handleChange}
                placeholder="Optional"
              />

              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit">Submit</button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}