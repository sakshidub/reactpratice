import React from "react";
import { Link } from "react-router-dom"; // React Router
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./css/global.css";

function Welcomeapp() {
  return (
    <div className="medical-page">
      {/* ===== Navbar ===== */}
      <nav className="navbar navbar-expand-lg navbar-light bg-info px-4 custom-navbar">
        <Link
          to="/userlogin"
          className="navbar-brand fw-bold text-white d-flex align-items-center"
        >
          <span className="logo-circle me-2">+</span> Hospital
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mx-2">
              <Link to="/userlogin" className="nav-link active text-white underline-link">
                Home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/userlogin" className="nav-link text-white">
                About us
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/userlogin" className="nav-link text-white">
                Work
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/userlogin" className="nav-link text-white">
                Contact
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/userlogin" className="nav-link text-white">
                Login
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <div className="container py-5 hero-section">
        <div className="row align-items-center">
          {/* Left Side: Text */}
          <div className="col-md-6">
            <h1 className="fw-bold text-info">Medical and Clinical Center</h1>
            <h2 className="fw-normal text-info">Your Health, Our Priority!</h2>
            <p className="text-muted">
              At Medical Service, we prioritize your health and well-being. Our dedicated team of professional is here to provide exceptional medical care tailored to your needs. Choose us for:
              <ul>
                <li>check up</li>
                <li>Specialized Expertise</li>
                <li>Vaccinations</li>
                <li>Diagnostic Service</li>
                <li>Holistic Care</li>
              </ul>
            </p>
            <Link to="/UserMainPage" className="btn btn-info text-white fw-bold px-4">
              Learn More
            </Link>
            <p className="mt-3 text-secondary">
              <i className="bi bi-geo-alt-fill me-2"></i> 345 NE 2nd Ave, Miami,
              FL 33132
            </p>
          </div>

          {/* Right Side: Doctors & Shapes */}
          <div className="col-md-6 position-relative">
            {/* Decorative Shapes */}
            <div className="shape circle-small"></div>
            <div className="shape circle-striped"></div>
            <div className="shape plus-symbol">+</div>

            {/* Doctors */}
            <div className="doctor-img doctor1">
              <img
                src="https://img.freepik.com/premium-photo/senior-doctor_488220-37203.jpg"
                alt="Doctor 1"
              />
            </div>
            <div className="doctor-img doctor2">
              <img
                src="https://as2.ftcdn.net/v2/jpg/02/60/04/09/1000_F_260040900_oO6YW1sHTnKxby4GcjCvtypUCWjnQRg5.jpg"
                alt="Doctor 2"
              />
            </div>
            <div className="doctor-img doctor3">
              <img
                src="https://geospatialmedia.s3.amazonaws.com/wp-content/uploads/2018/03/17_SWS_05418_GIS-in-Healthcare_Blog-Preview_US_960x300.jpg"
                alt="Doctor 3"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ===== Wave Background ===== */}
      <div className="wave-shape"></div>
    </div>
  );
}

export default Welcomeapp;