import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';

function Mygraphpage() {
  const [userlist, setUserlist] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedId, setSelectedId] = useState("all");

  // Fetch user data
  useEffect(() => {
    axios.get('https://dummyjson.com/users')
      .then(res => {
        const formatted = res.data.users.map(user => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          age: user.age,
          weight: user.weight,
          height: user.height
        }));
        setUserlist(formatted);
        setFilteredData(formatted); // default: show all
      });
  }, []);

  // Handle dropdown change
  const handleChange = (e) => {
    const value = e.target.value;
    setSelectedId(value);
    if (value === "all") {
      setFilteredData(userlist);
    } else {
      const single = userlist.filter(user => user.id === parseInt(value));
      setFilteredData(single);
    }
  };

  return (
    <div>
      <style>{`
        .select-container {
          display: flex;
          justify-content: start;
          margin-bottom: 15px;
        }
        select.form-select {
          width: 200px;
        }
      `}</style>

      {/* Select ID Dropdown */}
      <div className="select-container">
        <select className="form-select" value={selectedId} onChange={handleChange}>
          <option value="all">Show All Users</option>
          {userlist.map(user => (
            <option key={user.id} value={user.id}>
              {user.id} - {user.name}
            </option>
          ))}
        </select>
      </div>

      {/* Bar Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={filteredData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} height={60} />
          <YAxis />
          <Tooltip />
          <Legend verticalAlign="top" height={36} />
          <Bar dataKey="age" fill="#8884d8" name="Age" />
          <Bar dataKey="weight" fill="#82ca9d" name="Weight" />
          <Bar dataKey="height" fill="#ffc658" name="Height" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Mygraphpage;
