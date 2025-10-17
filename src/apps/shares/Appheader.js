import React from 'react';
import { Link } from 'react-router-dom';

function Appheader() {
    return (
        <div>
            <style>
                {`
          .custom-navbar {
            background-color: #111;
            padding: 10px 20px;
          }

          .navbar-nav .nav-link {
            font-weight: 600;
            letter-spacing: 1px;
            margin-right: 15px;
            color: #ccc !important;
          }

          .navbar-nav .nav-link:hover {
            color: #fff !important;
          }

          .navbar-nav .nav-link.active {
            color: red !important;
          }

          .navbar-brand {
            color: white !important;
            font-weight: bold;
            font-size: 20px;
          }
        `}
            </style>

            <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand">LOGO</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to="/" className="nav-link active">HOME</Link>
                            </li>
                            <li className="nav-item dropdown">
                                <li className="nav-item dropdown">
                                    <button
                                        className="nav-link dropdown-toggle btn btn-link"
                                        id="pageDropdown"
                                        type="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        PAGE
                                    </button>
                                    <ul className="dropdown-menu" aria-labelledby="pageDropdown">
                                        <li><Link className="dropdown-item" to="/about">About</Link></li>
                                        <li><Link className="dropdown-item" to="/services">Services</Link></li>
                                    </ul>
                                </li>

                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="/about">About</Link></li>
                                    <li><Link className="dropdown-item" to="/services">Services</Link></li>
                                </ul>
                            </li>
                            <li className="nav-item">
                                <Link to="/work" className="nav-link">WORK</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/blog" className="nav-link">BLOG</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/contact" className="nav-link">CONTACT</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Appheader;
