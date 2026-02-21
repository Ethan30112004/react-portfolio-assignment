import { NavLink } from "react-router-dom";
import logo from "../assets/logo1.png";

export default function Navbar() {
  return (
    <nav className="navBar">
      <ul>
        <li className="brand">
                <NavLink className="brandLink" to="/">
                    <img src={logo} alt="Logo" className="logo" />
                    <span className="brandText">Ethan Nguyen</span>
                </NavLink>
        </li>

        <li>
            <NavLink
                to="/" end className={({ isActive }) => isActive ? "active" : ""}>Home
            </NavLink>
        </li>

        <li>
            <NavLink
                to="/about"className={({ isActive }) => isActive ? "active" : ""}>About
            </NavLink>
        </li>

        <li>
            <NavLink
                to="/projects"className={({ isActive }) => isActive ? "active" : ""}>Projects
            </NavLink>
        </li>

        <li>
            <NavLink
                to="/services"className={({ isActive }) => isActive ? "active" : ""}>Services
            </NavLink>
        </li>

        <li>
            <NavLink
                to="/contact"className={({ isActive }) => isActive ? "active" : ""}>Contact
            </NavLink>
        </li>
        <li>
            <NavLink
                to="/resume"className={({ isActive }) => isActive ? "active" : ""}>Resume
            </NavLink>
        </li>
      </ul>
    </nav>
  );
}