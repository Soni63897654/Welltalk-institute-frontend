import React from "react";
import { Link } from "react-router-dom";

import "../../styles/Home.css";

function Footer() {
  return (
    <footer className="wt-footer-frame pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          
          {/* Column 1: Brand Pitch */}
          <div className="col-lg-4 col-md-6">
            <h4 className="footer-brand-heading mb-3">WellTalk.</h4>
            <p className="footer-brand-pitch-text small">
              Empowering professionals and students with real live 1-on-1 English speaking practice sessions. Erase your stage fear forever.
            </p>
            <div className="d-flex gap-3 fs-5 mt-3 footer-social-row">
              <i className="fa-brands fa-facebook custom-hover-icon"></i>
              <i className="fa-brands fa-instagram custom-hover-icon"></i>
              <i className="fa-brands fa-linkedin custom-hover-icon"></i>
              <i className="fa-brands fa-youtube custom-hover-icon"></i>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="footer-section-title text-uppercase small tracking-wider mb-3">Explore</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-decoration-none custom-footer-link">Home Dashboard</Link></li>
              <li><Link to="/courses" className="text-decoration-none custom-footer-link">English Batches</Link></li>
              <li><Link to="/about" className="text-decoration-none custom-footer-link">Our Legacy</Link></li>
              <li><Link to="/contact" className="text-decoration-none custom-footer-link">Help Desk</Link></li>
            </ul>
          </div>

          {/* Column 3: Management */}
          <div className="col-lg-2 col-md-6">
            <h6 className="footer-section-title text-uppercase small tracking-wider mb-3">Management</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/profile" className="text-decoration-none custom-footer-link">User Profile</Link></li>
              <li><Link to="/add" className="text-decoration-none custom-footer-link">Add Program</Link></li>
              <li><Link to="/login" className="text-decoration-none custom-footer-link">Student Login</Link></li>
              <li><Link to="/register" className="text-decoration-none custom-footer-link">Enroll Free</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Core Metrics */}
          <div className="col-lg-4 col-md-6">
            <h6 className="footer-section-title text-uppercase small tracking-wider mb-3">Support Desk</h6>
            <p className="small footer-support-metric mb-2"><i className="fa-solid fa-location-dot me-2 support-icon"></i> Tech Park, Sector 62, Noida, UP</p>
            <p className="small footer-support-metric mb-2"><i className="fa-solid fa-phone me-2 support-icon"></i> +91 98765 43210</p>
            <p className="small footer-support-metric mb-0"><i className="fa-solid fa-envelope me-2 support-icon"></i> support@welltalk.com</p>
          </div>

        </div>

        <hr className="my-4 footer-divider-line" />

        {/* Copyright Row */}
        <div className="row small footer-copyright-text">
          <div className="col-md-6 text-center text-md-start">
            &copy; 2026 WellTalk Systems Private Limited. All Rights Reserved.
          </div>
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            Made with <i className="fa-solid fa-heart footer-heart-icon mx-1"></i> for Fluency.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;