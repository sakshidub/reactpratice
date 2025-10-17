import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts';

// Color palette for the pie chart
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#a4de6c', '#d0ed57'];

function PiegraphPage() {
  const [userData, setUserData] = useState([]);

  // Fetch data from API
  useEffect(() => {
    axios.get('https://dummyjson.com/users')
      .then(response => {
        setUserData(response.data.users);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, []);

  // Process data for Pie Chart (Blood Group Distribution)
  const bloodGroupCount = userData.reduce((acc, user) => {
    acc[user.bloodGroup] = (acc[user.bloodGroup] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(bloodGroupCount).map(([group, count]) => ({
    name: group,
    value: count
  }));

  // Process data for Bar Chart (Average Age per Blood Group)
  const ageGroupMap = {};

  userData.forEach(user => {
    const group = user.bloodGroup;
    if (!ageGroupMap[group]) {
      ageGroupMap[group] = { totalAge: 0, count: 0 };
    }
    ageGroupMap[group].totalAge += user.age;
    ageGroupMap[group].count += 1;
  });

  const barData = Object.entries(ageGroupMap).map(([group, data]) => ({
    bloodGroup: group,
    avgAge: (data.totalAge / data.count).toFixed(1)
  }));

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">User Data Charts</h2>

      <div className="row">
        <div className="col-md-6">
          <h5 className="text-center">Blood Group Distribution (Pie Chart)</h5>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                label
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="col-md-6">
          <h5 className="text-center">Average Age by Blood Group (Bar Chart)</h5>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bloodGroup" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="avgAge" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default PiegraphPage;
