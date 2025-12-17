import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    if (!email || !password) return setErr("Provide email and password");
    const res = await api.post("/auth/login", { email, password });
    if (!res.ok) return setErr(res.error?.message || "Login failed");
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit}>
        <label className="block">
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
          />
        </label>
        <label className="block mt-3">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
          />
        </label>
        <div className="flex justify-between items-center mt-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Login
          </button>
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-sm text-gray-600"
          >
            Create account
          </button>
        </div>
      </form>
    </div>
  );
}
