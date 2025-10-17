import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function UserDetailspage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/users/${id}`)
      .then(res => setUser(res.data));
  }, [id]);

  if (!user) {
    return (
      <>
        <style>{`
          .fullpage-loader {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        `}</style>
        <div className="fullpage-loader">
          <p className="text-center">Loading user details...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .user-fullpage {
          height: 100vh;
          display: flex;
          flex-direction: row;
          background: #f8f9fa;
        }

        .profile-sidebar {
          flex: 1;
          background-color: #343a40;
          color: white;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .profile-sidebar img {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #0d6efd;
          margin-bottom: 20px;
        }

        .profile-sidebar h3 {
          margin-bottom: 10px;
          color: #0d6efd;
        }

        .profile-sidebar p {
          margin: 0;
          color: #ccc;
        }

        .profile-details {
          flex: 2;
          padding: 40px;
          overflow-y: auto;
          background: white;
        }

        .section-title {
          font-size: 20px;
          margin-top: 20px;
          color: #0d6efd;
          font-weight: 600;
        }

        .detail-row {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 10px;
        }

        .detail-box {
          width: calc(50% - 10px);
        }

        .detail-label {
          font-weight: 600;
          margin-bottom: 4px;
          display: block;
        }

        .address-box {
          background-color: #f1f1f1;
          padding: 15px;
          border-radius: 10px;
          margin-top: 10px;
        }

        @media(max-width: 768px) {
          .user-fullpage {
            flex-direction: column;
          }

          .detail-box {
            width: 100%;
          }

          .profile-sidebar {
            padding: 30px 10px;
          }

          .profile-details {
            padding: 20px;
          }
        }
      `}</style>

      <div className="user-fullpage">
        <div className="profile-sidebar">
          <img src={user.image} alt={user.username} />
          <h3>{user.username}</h3>
          <p>{user.email}</p>
        </div>

        <div className="profile-details">
          <h4 className="section-title">Personal Information</h4>
          <div className="detail-row">
            <div className="detail-box">
              <span className="detail-label">Gender:</span> {user.gender}
            </div>
            <div className="detail-box">
              <span className="detail-label">Age:</span> {user.age}
            </div>
            <div className="detail-box">
              <span className="detail-label">Phone:</span> {user.phone}
            </div>
            <div className="detail-box">
              <span className="detail-label">Birth Date:</span> {user.birthDate}
            </div>
            <div className="detail-box">
              <span className="detail-label">Blood Group:</span> {user.bloodGroup}
            </div>
            <div className="detail-box">
              <span className="detail-label">Eye Color:</span> {user.eyeColor}
            </div>
            <div className="detail-box">
              <span className="detail-label">Weight:</span> {user.weight} kg
            </div>
            <div className="detail-box">
              <span className="detail-label">Height:</span> {user.height} cm
            </div>
          </div>

          <h4 className="section-title">Address</h4>
          <div className="address-box">
            <p><strong>Address:</strong> {user.address?.address}</p>
            <p><strong>City:</strong> {user.address?.city}</p>
            <p><strong>State:</strong> {user.address?.state}</p>
            <p><strong>Postal Code:</strong> {user.address?.postalCode}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserDetailspage;
