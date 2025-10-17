import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUserMd } from "react-icons/fa";

const doctors = [
  { id: 1, name: "Dr. John Doe", specialization: "Cardiologist" },
  { id: 2, name: "Dr. Jane Smith", specialization: "Dermatologist" },
  { id: 3, name: "Dr. Michael Johnson", specialization: "Orthopedic Surgeon" },
  { id: 4, name: "Dr. Emily Williams", specialization: "Pediatrician" },
  { id: 5, name: "Dr. David Brown", specialization: "Neurologist" },
  { id: 6, name: "Dr. Radhika Sharma", specialization: "Cardiologist" },
  { id: 7, name: "Dr. Manish Verma", specialization: "Dermatologist" },
  { id: 8, name: "Dr. Anjali Mehta", specialization: "Pediatrician" },
  { id: 9, name: "Dr. Sameer Khan", specialization: "Neurologist" },
  { id: 10, name: "Dr. Neha Aggarwal", specialization: "Gynecologist" },
  { id: 11, name: "Dr. Arjun Patel", specialization: "Orthopedic" }
];

function Doctorinfo() {
  const openProfile = (doctor) => {
    alert(`Opening profile of ${doctor.name}`);
  };

  return (
    <div className="container mt-5">
      {/* Inline CSS styling block */}
      <style>{`
        .custom-table {
          border-radius: 10px;
          overflow: hidden;
        }

        .custom-table thead th {
          background-color: #1e2a78;
          color: white;
        }

        .custom-table td, .custom-table th {
          vertical-align: middle;
          text-align: center;
        }

        .custom-btn {
          border-radius: 20px;
          padding: 5px 15px;
          font-size: 0.9rem;
        }
      `}</style>

      <h3 className="text-center mb-4 text-primary">
        <FaUserMd className="me-2" /> Doctor Information
      </h3>

      <div className="table-responsive">
        <table className="table table-bordered table-striped custom-table shadow">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialization}</td>
                <td>
                  <button
                    className="btn btn-primary custom-btn"
                    onClick={() => openProfile(doctor)}
                  >
                    Open Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Doctorinfo;
