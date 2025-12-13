import { useEffect, useState } from "react";
import "./AdminUsers.css";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await fetch("https://lax360backend.onrender.com/api/admin/users", {
        method: "GET",
        credentials: "include",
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
        credentials: "include",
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
        credentials: "include",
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
    <div className="admin-users-container">
      <h1>Manage Users</h1>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role || "user"}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => setEditingUser(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => deleteUser(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* EDIT MODAL */}
      {editingUser && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3>Edit User</h3>

            <input
              className="modal-input"
              type="text"
              value={editingUser.name}
              onChange={(e) =>
                setEditingUser({ ...editingUser, name: e.target.value })
              }
            />

            <input
              className="modal-input"
              type="email"
              value={editingUser.email}
              onChange={(e) =>
                setEditingUser({ ...editingUser, email: e.target.value })
              }
            />

            <select
              className="modal-input"
              value={editingUser.role}
              onChange={(e) =>
                setEditingUser({ ...editingUser, role: e.target.value })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button className="btn-save" onClick={updateUser}>
              Save
            </button>

            <button className="btn-cancel" onClick={() => setEditingUser(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
