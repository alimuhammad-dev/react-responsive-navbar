import "./navbar.css";
import { useState } from "react";
import { Link } from "react-router-dom";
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
              <Link to="/" onClick={() => setShowMenu(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setShowMenu(false)}>
                About
              </Link>
            </li>
            <li>
              <Link to="/services" onClick={() => setShowMenu(false)}>
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setShowMenu(false)}>
                Contact
              </Link>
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

    
    </>
  );
};

export default Navbar;