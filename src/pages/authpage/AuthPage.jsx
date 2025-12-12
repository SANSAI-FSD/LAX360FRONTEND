
import "./Auth.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "https://lax360backend.onrender.com/api";
const AUTH_BASE = "/auth";

function AuthPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // "login" | "register"

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint =
        mode === "login"
          ? `${AUTH_BASE}/login`
          : `${AUTH_BASE}/register`;

      let body;

      if (mode === "login") {
        // LOGIN WITH NAME + PASSWORD
        body = {
          name: form.name,
          password: form.password,
        };
      } else {
        // REGISTER WITH NAME + EMAIL + PASSWORD
        body = {
          name: form.name,
          email: form.email,
          password: form.password,
        };
      }

      const res = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(body),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);


      if (!res.ok) {
        throw new Error(data.message || data.error || "Something went wrong");
      }

      // ------------------ ADMIN CHECK ------------------ //
      const isAdmin = data.user.name.endsWith("@admin");
      localStorage.setItem("isAdmin", isAdmin);

      if (isAdmin) {
        navigate("/admin", { state: { user: data.user } });
      } else {
        navigate("/DashBoardHome", { state: { user: data.user } });
      }
      // ------------------------------------------------- //

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <h2 className="auth-title">
          {mode === "login" ? "Login with Name" : "Create Account"}
        </h2>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Name for BOTH login + register */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          {/* Email only for REGISTER */}
          {mode === "register" && (
            <div className="form-group">
              <label htmlFor="email">Email (required only for register)</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required={mode === "register"}
              />
            </div>
          )}

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Login"
              : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
