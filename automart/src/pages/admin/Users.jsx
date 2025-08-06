import React, { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import "./style/adminUsers.css";

function Users() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Omkar Yadav",
      email: "omkar@example.com",
    },
    {
      id: 2,
      name: "Pradnya Nikam",
      email: "pradnya@example.com",
    },
    {
      id: 3,
      name: "Sakshi Patil",
      email: "sakshi@example.com",
    },
  ]);

  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div className="users-page">
      <AdminSidebar />
      <div className="users-content">
        <h1>Registered Users</h1>
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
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

export default Users;
