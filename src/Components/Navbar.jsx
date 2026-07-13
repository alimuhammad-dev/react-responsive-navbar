import "./navbar.css";
import { useState } from "react";
import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaYoutubeSquare,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <nav className="main_nav">
        {/* Logo */}
        <div className="logo">
          <h2>
            <span>S</span>yed <span>E</span>nterprises
          </h2>
        </div>

        {/* Navigation */}
        <div className={showMenu ? "menu_links active" : "menu_links"}>
          <ul>
            <li>
              <a href="#" onClick={() => setShowMenu(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setShowMenu(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setShowMenu(false)}>
                Services
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setShowMenu(false)}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="social_media">
          <ul className="social_media_desktop">
            <li>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <FaYoutubeSquare />
              </a>
            </li>

            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagramSquare />
              </a>
            </li>

            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookSquare />
              </a>
            </li>
          </ul>
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setShowMenu(!showMenu)}
        >
          {showMenu ? <FaTimes /> : <FaBars />}
        </div>
      </nav>

      <section className="hero_section">
        <p>Welcome To</p>
        <h1>Syed Enterprises</h1>
      </section>
    </>
  );
};

export default Navbar;