import React from 'react';
import { FaBars, FaBell, FaCommentDots, FaSearch } from "react-icons/fa";
import './Navbar.css';
const Navbar: React.FC = () => {
  return (
      <nav>
        <FaBars className="toggle-sidebar"/>
        <form action="#">
          <div className="nav__form-group">
            <input type="text" placeholder="Search..." />
            <FaSearch className="icon"/>
            <i className="bx bx-search "></i>
          </div>
        </form>
        <a href="#" className="nav__nav-link">
          <FaBell className="icon" />
          <span className="nav__badge">5</span>
        </a>
        <a href="#" className="nav__nav-link">
          <FaCommentDots className="icon" />
          <span className="nav__badge">8</span>
        </a>
        <span className="nav__divider"></span>
        <div className="nav__profile">
          <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9"
            alt="profile"
          />
          <ul className="nav__profile-link">
            <li><a href="#"><i className="bx bxs-user-circle icon"></i> Profile</a></li>
            <li><a href="#"><i className="bx bxs-cog"></i> Settings</a></li>
            <li><a href="#"><i className="bx bxs-log-out-circle"></i> Logout</a></li>
          </ul>
        </div>
      </nav>
  );
};

export default Navbar;
