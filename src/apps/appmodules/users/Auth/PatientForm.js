import React from 'react';
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function UserForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const navigate = useNavigate();

  const myformsubmit = async (data) => {
    try {
      const formData = new FormData();
      for (let key in data) {
        formData.append(key, data[key]);
      }

      await axios.post("http://localhost:8080/patient/UserForm", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Patient Registered Successfully!");
      reset();
      navigate("/Userlogin");
    } catch (err) {
      console.error(err);
      alert("❌ Error saving data");
    }
  };

  return (
    <div style={{
      backgroundImage: 'url("https://img.freepik.com/free-photo/clipboard-with-ribbons-candles_23-2147628613.jpg")',
      backgroundSize: 'cover', backgroundRepeat: 'repeat', minHeight: '100vh',
    }}>
      <div className="container-fluid bg-info text-center p-3">
        <h2>Patient Registration Form</h2>
      </div>

      <div className="container my-4 p-4 border rounded bg-light shadow" style={{ maxWidth: '900px' }}>
        <h4 className="text-center mb-4">PATIENT DETAILS</h4>

        <form onSubmit={handleSubmit(myformsubmit)}>

          {/* First and Last Name */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label>First Name</label>
              <input type="text" className="form-control" {...register("firstName", { required: "First name is required" })} />
              {errors.firstName && <p className="text-danger">{errors.firstName.message}</p>}
            </div>

            <div className="col-md-6">
              <label>Last Name</label>
              <input type="text" className="form-control" {...register("lastName", { required: "Last name is required" })} />
              {errors.lastName && <p className="text-danger">{errors.lastName.message}</p>}
            </div>
          </div>

          {/* City and Address */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label>City</label>
              <input type="text" className="form-control" {...register("city", { required: "City is required" })} />
              {errors.city && <p className="text-danger">{errors.city.message}</p>}
            </div>

            <div className="col-md-6">
              <label>Residential Address</label>
              <input type="text" className="form-control" {...register("address", { required: "Address is required" })} />
              {errors.address && <p className="text-danger">{errors.address.message}</p>}
            </div>
          </div>

          {/* Email and Phone */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label>Email Address:</label>
              <input type="email" className="form-control" {...register("email", { required: "Email is required" })} />
              {errors.email && <p className="text-danger">{errors.email.message}</p>}
            </div>

            <div className="col-md-6">
              <label>Contact No:</label>
              <input type="text" className="form-control" {...register("contact", { required: "Contact number is required" })} />
              {errors.contact && <p className="text-danger">{errors.contact.message}</p>}
            </div>
          </div>

          {/* Gender, Age, BloodGroup */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label>Gender</label>
              <select className="form-select" {...register("gender", { required: "Gender is required" })}>
                <option value="">--Select--</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="col-md-4">
              <label>Age</label>
              <input type="number" className="form-control" {...register("age", { required: "Age is required" })} />
            </div>

            <div className="col-md-4">
              <label>Blood Group</label>
              <select className="form-select" {...register("bloodgroup", { required: "Blood group is required" })}>
                <option value="">--Select--</option>
                <option>A+</option>
                <option>B+</option>
                <option>O+</option>
                <option>AB+</option>
              </select>
            </div>
          </div>

          {/* File Upload */}
          <div className="mb-3">
            <label>Aadhar Card Image</label>
            <input type="file" className="form-control" {...register("aadhar", { required: "Aadhar image is required" })} />
          </div>

          {/* Buttons */}
          <button type="submit" className="btn btn-primary me-2">Submit</button>
          <button type="button" className="btn btn-secondary" onClick={() => reset()}>Reset</button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
