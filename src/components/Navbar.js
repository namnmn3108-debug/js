import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-brand">
          <Link to="/todos">TodoApp</Link>
        </div>
        <div className="navbar-menu">
          <Link to="/todos" className="navbar-item">
            Todos
          </Link>
          <Link to="/stats" className="navbar-item">
            Stats
          </Link>
        </div>
        <div className="navbar-end">
          <span className="navbar-user">
            Hello, {currentUser?.name || currentUser?.email}
          </span>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
