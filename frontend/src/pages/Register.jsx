import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    if (!name || !email || !password) return setErr("All fields required");
    const res = await api.post("/auth/register", { name, email, password });
    if (!res.ok) {
      const errMsg =
        typeof res.error === "string"
          ? res.error
          : res.error?.message || "Register failed";
      return setErr(errMsg);
    }
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit}>
        <label className="block">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
          />
        </label>
        <label className="block mt-3">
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
          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Create
          </button>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm text-gray-600"
          >
            Already have account
          </button>
        </div>
      </form>
    </div>
  );
}
