// src/auth/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // NOTE: This calls http://localhost:9090/api/auth/login because of baseURL
      const res = await api.post("/auth/login", form);

      // Normalize role to uppercase for ProtectedRoute checks
      const roleUpper = (res.data.role || "").toString().toUpperCase();

      // Save auth info
      // IMPORTANT: token must be a raw JWT (without "Bearer "); axios will prepend if needed
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", roleUpper);
      localStorage.setItem("email", res.data.email || form.email);

      // Navigate by role
      if (roleUpper === "ADMIN") navigate("/admin");
      else if (roleUpper === "SECURITY") navigate("/security");
      else navigate("/user");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Login failed";
      alert(msg);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      {/* Local styles for small animations (no external changes) */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(8px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 0 rgba(59,130,246,0)); }
          50% { filter: drop-shadow(0 0 10px rgba(59,130,246,0.35)); }
        }
        .welcome-anim { animation: floatUp 800ms ease-out both; }
        .welcome-glow { animation: glow 3s ease-in-out infinite; }
      `}</style>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md"
      >
        {/* Welcoming banner */}
        <div className="mb-6 text-center welcome-anim">
          <div className="inline-block px-6 py-3 rounded-2xl shadow-lg bg-white/70 backdrop-blur-md border border-blue-200">
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent welcome-glow">
              Welcome to Society Connect
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Seamless living. Simple management. ✨
            </p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-6 text-blue-700">
          Login
        </h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 border rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
        <p className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <span
            className="text-blue-600 hover:underline cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
