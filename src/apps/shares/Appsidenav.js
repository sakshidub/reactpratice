import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaTachometerAlt, FaUserTie } from 'react-icons/fa';
import { TbFileInvoice } from "react-icons/tb";

function Appsidenav() {
  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        .sidebar {
          width: 100%;
          background-color: #111;
          height: 100vh;
          padding-top: 20px;
          color: white;
        }

        .sidebar-menu {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          color: white;
          padding: 12px 20px;
          text-decoration: none;
          transition: background 0.3s;
        }

        .sidebar-link:hover {
          background-color: #222;
        }

        .sidebar-link .icon {
          margin-right: 12px;
          font-size: 18px;
        }
      `}</style>

      {/* Sidebar Structure */}
      <div className="sidebar">
        <ul className="sidebar-menu">

          <li>
            <Link to="Homepage" className="sidebar-link">
              <span className="icon"><FaHome /></span>
              <span className="label">Home</span>
            </Link>
          </li>

          <li>
            <Link to="Dashboardpage" className="sidebar-link">
              <span className="icon"><FaTachometerAlt /></span>
              <span className="label">Dashboard</span>
            </Link>
          </li>

          <li>
            <Link to="Employeepage" className="sidebar-link">
              <span className="icon"><FaUserTie /></span>
              <span className="label">Patient</span>
            </Link>
          </li>

          <li>
            <Link to="/invoice" className="sidebar-link">
              <span className="icon"><TbFileInvoice /></span>
              <span className="label">Invoice</span>
            </Link>
          </li>
          <li>
            <Link to="Mygraphpage" className="sidebar-link">
              <span className="icon"><TbFileInvoice /></span>
              <span className="label">Graph</span>
            </Link>
          </li>

        </ul>
      </div>
    </>
  );
}

export default Appsidenav;
