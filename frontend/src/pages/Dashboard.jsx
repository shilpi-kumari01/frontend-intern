import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [q, setQ] = useState("");

  async function load() {
    const p = await api.get("/profile");
    if (p.ok) setProfile(p.data);
    const t = await api.get("/tasks");
    if (t.ok) setTasks(t.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e) {
    e.preventDefault();
    if (!title) return;
    const res = await api.post("/tasks", { title });
    if (res.ok) setTasks((prev) => [res.data, ...prev]);
    setTitle("");
  }

  async function toggle(id, completed) {
    const res = await api.put(`/tasks/${id}`, { completed: !completed });
    if (res.ok)
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
  }

  async function remove(id) {
    const res = await api.delete(`/tasks/${id}`);
    if (res.ok) setTasks((prev) => prev.filter((t) => t._id !== id));
  }

  async function search() {
    const res = await api.get(`/tasks?q=${encodeURIComponent(q)}`);
    if (res.ok) setTasks(res.data);
  }

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <div className="text-sm text-gray-600">
            {profile ? `Hello, ${profile.name}` : "Loading profile..."}
          </div>
        </div>
        <div>
          <button onClick={logout} className="text-sm text-red-600">
            Logout
          </button>
        </div>
      </div>

      <div className="mb-4 bg-white p-4 rounded shadow">
        <form onSubmit={create} className="flex gap-2">
          <input
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button className="bg-blue-600 text-white px-3 rounded">Add</button>
        </form>
        <div className="mt-3 flex gap-2">
          <input
            placeholder="Search tasks"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 p-2 border rounded"
          />
          <button onClick={search} className="bg-gray-200 px-3 rounded">
            Search
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t._id}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className={t.completed ? "line-through text-gray-500" : ""}>
                {t.title}
              </div>
              <div className="text-xs text-gray-400">
                {new Date(t.createdAt).toLocaleString()}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => toggle(t._id, t.completed)}
                className="text-sm text-blue-600"
              >
                {t.completed ? "Mark open" : "Complete"}
              </button>
              <button
                onClick={() => remove(t._id)}
                className="text-sm text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
