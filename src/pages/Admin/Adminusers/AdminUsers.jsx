

import { useEffect, useState } from "react";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users (protected route)
  const fetchUsers = async () => {
    try {
      const res = await fetch("https://lax360backend.onrender.com/api/admin/users", {
        method: "GET",
        credentials: "include", // REQUIRED for sessions
      });

      const data = await res.json();

      if (data.success) {
        setUsers(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await fetch(`https://lax360backend.onrender.com/api/admin/users/${id}`, {
        method: "DELETE",
        credentials: "include", // REQUIRED
      });

      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // Update user
  const updateUser = async () => {
    try {
      await fetch(`https://lax360backend.onrender.com/api/admin/users/${editingUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // REQUIRED
        body: JSON.stringify(editingUser),
      });

      fetchUsers();
      setEditingUser(null);
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h1>Manage Users</h1>

      {/* TABLE */}
      <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#e2e8f0" }}>
            <th style={th}>Name</th>
            <th style={th}>Email</th>
            <th style={th}>Role</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id} style={tr}>
              <td style={td}>{user.name}</td>
              <td style={td}>{user.email}</td>
              <td style={td}>{user.role || "user"}</td>
              <td style={td}>
                <button
                  onClick={() => setEditingUser(user)}
                  style={btnEdit}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteUser(user._id)}
                  style={btnDelete}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* EDIT MODAL */}
      {editingUser && (
        <div style={modal}>
          <div style={modalContent}>
            <h3>Edit User</h3>

            <input
              type="text"
              value={editingUser.name}
              onChange={(e) =>
                setEditingUser({ ...editingUser, name: e.target.value })
              }
              style={input}
            />

            <input
              type="email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
              style={input}
            />

            <select
              value={editingUser.role}
              onChange={(e) =>
                setEditingUser({ ...editingUser, role: e.target.value })
              }
              style={input}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button onClick={updateUser} style={btnSave}>Save</button>
            <button onClick={() => setEditingUser(null)} style={btnCancel}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

const th = { padding: "10px", textAlign: "left" };
const td = { padding: "10px", borderBottom: "1px solid #ddd" };
const tr = { background: "white" };

const btnEdit = {
  padding: "6px 10px",
  marginRight: "8px",
  background: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnDelete = {
  padding: "6px 10px",
  background: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const input = {
  display: "block",
  width: "100%",
  margin: "10px 0",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const modal = {
  position: "fixed",
  top: 0, left: 0,
  width: "100%", height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalContent = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
};

const btnSave = {
  background: "#16a34a",
  padding: "8px 12px",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginTop: "10px",
  borderRadius: "6px",
};

const btnCancel = {
  background: "#6b7280",
  padding: "8px 12px",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginLeft: "10px",
  borderRadius: "6px",
};

export default AdminUsers;
