import React, { memo, useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logoImg from "../../assets/logo.png";
import "./Header.css";

const MENU_ITEMS = [
  { label: "Home", path: "/" },
  {
    label: "English Speaking",
    children: [
      { label: "Spoken English Lab", path: "/courses/spoken-english" },
      { label: "English Grammar", path: "/courses/grammar" },
      { label: "IELTS / PTE Masterclass", path: "/courses/ielts-pte" },
    ],
  },
  {
    label: "Public Speaking",
    children: [
      { label: "Stage Fear Removal", path: "/programs/stage-fear" },
      { label: "Advanced Oratory", path: "/programs/advanced" },
    ],
  },
  {
    label: "Interview Prep",
    children: [
      { label: "Corporate Ready Boot", path: "/programs/corporate" },
      { label: "Mock Interviews", path: "/programs/mocks" },
    ],
  },
  {
    label: "Personality Dev",
    children: [
      { label: "Executive Presence", path: "/courses/personality" },
      { label: "Social Etiquette", path: "/courses/etiquette" },
    ],
  },
  { label: "Study Abroad", path: "/study-abroad" },
];

function Header() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [openMenu, setOpenMenu] = useState(null);
  const headerRef = useRef(null);

  const toggleMenu = (label) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  const closeMenu = () => setOpenMenu(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isParentActive = (item) => {
    if (!item.children) return pathname === item.path;
    return item.children.some((sub) => pathname === sub.path);
  };

  return (
    <header className="wt-header" ref={headerRef}>
      <div className="wt-header-container">
        
        {/* LEFT LOGO SECTION */}
        <div className="wt-left">
          <Link to="/" className="wt-logo" onClick={closeMenu}>
            <div className="logo-container">
              <img src={logoImg} alt="WellTalk Logo" />
            </div>
            <div className="brand-text">
              <span className="brand-title">WELLTALK</span>
              <span className="brand-sub">INSTITUTE</span>
            </div>
          </Link>
        </div>

        {/* CENTER NAVIGATION */}
        <nav className="wt-nav">
          {MENU_ITEMS.map((item) => (
            <div key={item.label} className="nav-item">
              {!item.children ? (
                <Link
                  to={item.path}
                  className={`nav-root-link ${pathname === item.path ? "active" : ""}`}
                >
                  {item.label}
                </Link>
              ) : (
                <div className="dropdown-wrapper">
                  <button
                    type="button"
                    className={`nav-btn ${openMenu === item.label ? "btn-active" : ""} ${isParentActive(item) ? "parent-active" : ""}`}
                    onClick={() => toggleMenu(item.label)}
                    aria-haspopup="true"
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}
                    <svg className="premium-arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  <div className={`dropdown ${openMenu === item.label ? "show" : ""}`}>
                    {item.children.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        onClick={closeMenu}
                        className={`dropdown-link ${pathname === sub.path ? "sub-active" : ""}`}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* RIGHT SIDE SECTION */}
        <div className="wt-right">
          <div className="phone">
            <span className="phone-icon" aria-hidden="true">📞</span> +91 80761 06087
          </div>
          {user ? (
            <button type="button" className="account">My Account</button>
          ) : (
            <Link to="/login" className="cta" onClick={closeMenu}>
             Demo
            </Link>
          )}
        </div>

      </div>
    </header>
  );
}

export default memo(Header);