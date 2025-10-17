import React, { useState } from 'react';
import { FaUser, FaLock, FaUserMd } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function UserLogin() {
  const [accountType, setAccountType] = useState('Doctor');

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ background: 'linear-gradient(135deg, #d4a2f3, #8693f0)',}}>
      
      <div className="text-center p-4" style={{ width: '350px', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',}}>
        
        
        <div className="d-flex justify-content-around mb-3">
        
          {/* Doctor Option with Routing */}
        
          <Link to="/Doctorinfo" style={{ textDecoration: 'none', width: '45%' }} onClick={() => setAccountType('Doctor')}>
            
            <div className={`p-2 rounded text-center ${accountType === 'Doctor' ? 'border border-primary' : ''}`} style={{ cursor: 'pointer', color: 'inherit' }} >
              <FaUserMd size={30} />
              <p className="m-0">Doctor</p>
            </div>
          </Link>
          </div>

          

        {/* Greeting */}
        <p>
          Hello <strong>{accountType.toLowerCase()}</strong>, please fill out the form below to get started
        </p>

        {/* Email Input */}
        <div className="input-group mb-3">
          <span className="input-group-text bg-dark text-white">
            <FaUser />
          </span>
          <input type="email" className="form-control" placeholder="Email" />
        </div>

        {/* Password Input */}
        <div className="input-group mb-2">
          <span className="input-group-text bg-dark text-white">
            <FaLock />
          </span>
          <input type="password" className="form-control" placeholder="Password" />
        </div>

        {/* Forgot Password Link */}
        <div className="text-end mb-3">
          <button className="btn btn-link p-0" style={{ fontSize: '0.9rem', color: '#2f3a75', textDecoration: 'none', }} >
            Forgot?
          </button>
        </div>

        {/* Login Button */}
        <button className="btn w-100 mb-2" style={{ backgroundColor: '#1e2a78', color: 'white', borderRadius: '25px', padding: '10px', }}>
          Login
        </button>

        {/* Signup Link */}
        <p> No account?{' '} 
          <Link to="/UserForm" style={{ color: '#2f3a75', fontWeight: 'bold' }}> Registration </Link>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
