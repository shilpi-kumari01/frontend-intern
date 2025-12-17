import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
// Dashboard and route protection are handled via nested routes in main.jsx

export default function App() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">Assignment App</h1>
          <div>
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-blue-600"
            >
              Login
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}
