import axios from "axios";

const api = axios.create({
  baseURL: "https://lax360backend.onrender.com/api", // ⬅️ change if backend deployed
  withCredentials: true,                // allow cookies if using auth
});

export default api;
