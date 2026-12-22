import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import axios from "axios";
import "./Navbar.css";


const DASHBOARD_URL = "https://sangini-dashboard.vercel.app";
const API_URL = "https://sangini-e893.onrender.com";

function Navbar() {
  const location = useLocation();
  const token = localStorage.getItem("token");

  const [balance, setBalance] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "About", path: "/about" },
    { label: "Product", path: "/product" },
    { label: "Pricing", path: "/pricing" },
    { label: "Support", path: "/support" },
    { label: "Learn", path: "/learn" },
  ];

  useEffect(() => {
    let active = true;

    setBalance(null);

    if (token) {
      axios
        .get(`${API_URL}/me`, {
          headers: { Authorization: token },
        })
        .then((res) => {
          if (active) {
            setBalance(res.data.virtualBalance ?? 0);
          }
        })
        .catch((err) => console.error(err));
    }

    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const handleDashboardClick = (e) => {
    e.preventDefault();

    const currentToken = localStorage.getItem("token");

    if (!currentToken) {
      window.location.href = "/login";
      return;
    }

    window.location.href = `${DASHBOARD_URL}/?token=${encodeURIComponent(currentToken)}`;
  };

  return (
    <header className="sg-navbar">
      <nav className="sg-nav-inner" aria-label="Main navigation">
        {/* Logo */}
        <Link to="/" className="sg-nav-brand" aria-label="Sangini home">
          <svg
            className="sg-brand-symbol"
            viewBox="0 0 100 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <g
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 62 L35 15 L56 43 L70 24 L95 62" />
              <path d="M25 31 L35 38 L45 29" />
              <path d="M5 70 L95 70" />
            </g>
          </svg>

          <span className="sg-brand-name">Sangini</span>
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className={`sg-nav-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="sg-navigation"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation */}
        <div
          id="sg-navigation"
          className={`sg-nav-content ${menuOpen ? "is-open" : ""}`}
        >
          <ul className="sg-nav-links">
            {navLinks.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `sg-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Authentication */}
          <div className="sg-nav-actions">
            {token ? (
              <>
                {balance !== null && (
                  <div className="sg-nav-wallet">
                    <span className="sg-wallet-label">Virtual balance</span>

                    <span className="sg-wallet-value">
                      ₹
                      {Number(balance).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                )}

                <button
                  className="sg-nav-primary"
                  onClick={handleDashboardClick}
                >
                  Dashboard
                  <span aria-hidden="true">↗</span>
                </button>

                <button className="sg-nav-logout" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="sg-nav-login">
                  Log in
                </Link>

                <Link to="/signup" className="sg-nav-primary">
                  Get started
                  <span aria-hidden="true">↗</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
