import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MdOutlinePreview } from "react-icons/md";
import { FaUserEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { Link } from 'react-router-dom';

function Employeepage() {
    const [userlist, updateuserlist] = useState([]);

    // Fetch API data
    const myapi = () => {
        axios.get("https://dummyjson.com/users")
            .then((res) => {
                updateuserlist(res.data.users);
                localStorage.setItem("apidata", JSON.stringify(res.data.users));
            })
            .catch((err) => {
                console.error("API fetch error:", err);
            });
    };

    // Delete function
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this user?");
        if (confirmDelete) {
            const updatedList = userlist.filter((user) => user.id !== id);
            updateuserlist(updatedList);
            localStorage.setItem("apidata", JSON.stringify(updatedList));
        }
    };

    useEffect(() => {
        myapi();
    }, []);

    return (
        <div>
            {/* Embedded CSS */}
            <style>{`
                .custom-table {
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                    background-color: #ffffff;
                    border-radius: 10px;
                    overflow: hidden;
                }

                .custom-table th, .custom-table td {
                    vertical-align: middle;
                    text-align: center;
                }

                .profile-img {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    object-fit: cover;
                    border: 2px solid #007bff;
                }

                .table-hover tbody tr:hover {
                    background-color: #f1f1f1;
                    cursor: pointer;
                }

                .action-btn {
                    margin-right: 5px;
                }
            `}</style>

            <div className='container mt-4'>
                <h2 className='text-center mb-4'>Patient List</h2>
                <div className='table-responsive'>
                    <table className="table table-bordered table-hover custom-table">
                        <thead className='table-primary'>
                            <tr>
                                <th>#</th>
                                <th>Username</th>
                                <th>Age</th>
                                <th>Email</th>
                                <th>Birth Date</th>
                                <th>Phone</th>
                                <th>Profile</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userlist.map((u) => (
                                <tr key={u.id}>
                                    <td>{u.id}</td>
                                    <td>{u.username}</td>
                                    <td>{u.age}</td>
                                    <td>{u.email}</td>
                                    <td>{u.birthDate}</td>
                                    <td>{u.phone}</td>
                                    <td>
                                        <img src={u.image} alt={`profile-${u.id}`} className="profile-img" />
                                    </td>
                                    <td>
                                        <Link to={`/landing/UserDetailspage/${u.id}`} className='btn btn-primary btn-sm action-btn'>
                                            <MdOutlinePreview />
                                        </Link>
                                        <Link to={`/edituser/${u.id}`} className='btn btn-warning btn-sm action-btn'>
                                            <FaUserEdit />
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(u.id)}
                                            className='btn btn-danger btn-sm'>
                                            <AiFillDelete />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Employeepage;
