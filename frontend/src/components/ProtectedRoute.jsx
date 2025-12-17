import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../services/api";

export default function ProtectedRoute({ children }) {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    async function check() {
      try {
        const token = localStorage.getItem("token");
        if (!token) return setOk(false);
        const res = await api.get("/profile");
        if (res.ok) setOk(true);
        else setOk(false);
      } catch (err) {
        setOk(false);
      }
    }
    check();
  }, []);

  if (ok === null) return <div>Loading...</div>;
  if (!ok) return <Navigate to="/login" replace />;
  return children;
}
