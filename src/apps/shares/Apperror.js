import React from 'react';
import { IoArrowBackCircleSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';

function Apperror() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-danger text-white">
      <div className="text-center p-4 shadow rounded bg-dark bg-opacity-50">
        <h1 style={{ fontSize: '8rem' }}>404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="mb-4">The page you're looking for doesn't exist or was moved.</p>
        <Link to="/" className="btn btn-light btn-lg">
          <IoArrowBackCircleSharp className="me-2" />
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default Apperror;
