import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const footerLinks = [
    { text: "HOME", path: "/" },
    { text: "LAPTOP & ACCESSORIES", path: "/Laptop" },
    { text: "DESKTOP & ACCESSORIES", path: "/Computers" },
    { text: "LOGIN/REGISTER", path: "/Login" },
  
    { text: "MY CART", path: "/Cart" },
  ];

  return (
  <header className="header">
 
    <div className="center">
      <img
        src="/images/Copilot_20250809_204113.png"
        alt="Quantum Core Logo"
        className="logo"
         style={{ height: "200px", width: "auto" }}
      />
    </div>

     <div className="top-row">
    <div className="left">
      <img
        src="/images/contact-info.png"
        alt="Online Store"
        className="contact-info-img"
      />
    </div>

    <div className="right">
      <img
        src="/images/follow-us.png"
        alt="Follow Us"
        className="follow-us-img"
      />
    </div>
  </div>



 
      <nav className="footer-links">
        {footerLinks.map((item, index) => (
          <Link
            key={`footer-${index}`}
            to={item.path}
            className={isActive(item.path) ? "active-footer" : ""}
          >
            {item.text}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
